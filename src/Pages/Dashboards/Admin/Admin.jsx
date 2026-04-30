import React, { useState, useEffect } from 'react'
import "./Admin.css";
import { getWeb3 } from "../../../utils.js";
import DMed from "../../../contracts/DMed.json";
import Loading from '../../../Components/Loading/Loading';
import { useHistory } from 'react-router-dom';
import { TypeAnimation } from 'react-type-animation';

const Admin = () => {

    const [web3, setWeb3] = useState(undefined);
    const [accounts, setAccounts] = useState(undefined);
    const [contract, setContract] = useState(undefined);
    const history = useHistory();
    const [hospital, setHospital] = useState({ name: "", address: "", ethAdd: "" });
    const [org, setOrg] = useState({ name: "", ethAdd: "" });
    const [currentHospitalId, setCurrentHospitalId] = useState(undefined);
    const [currentOrgId, setCurrentOrgId] = useState(undefined);

    const isReady = () => {
        return (
            typeof contract !== 'undefined'
            && typeof web3 !== 'undefined'
            && typeof accounts !== 'undefined'
        );
    }

    useEffect(() => {
        const init = async () => {
            try {
                const web3 = await getWeb3();
                const accounts = await web3.eth.getAccounts();
                const networkId = 5777;
                const deployedNetwork = DMed.networks[networkId];
                if (deployedNetwork === undefined)
                    throw new Error('Make sure you are on the correct network (Ganache on port 7545, network id 5777).');
                const contract = new web3.eth.Contract(
                    DMed.abi,
                    deployedNetwork && deployedNetwork.address,
                );

                setWeb3(web3);
                setAccounts(accounts);
                setContract(contract);
            } catch (error) {
                window.alert(error);
                history.push("/dashboard");
            }
        }
        init();
        // listen for account change
        if (window.ethereum) {
            window.ethereum.on('accountsChanged', accounts => {
                setAccounts(accounts);
            });
        }
    }, [history]);

    if (!isReady()) {
        return <Loading />;
    }

    const updateIds = async () => {
        if(!isReady())
            return;
        try {
            const currHos = await contract.methods.hospitalId().call({ from: accounts[0] });
            const currOrg = await contract.methods.organizationId().call({ from: accounts[0] });

            setCurrentHospitalId(currHos);
            setCurrentOrgId(currOrg);
        } catch (err) {
            console.error("Failed to update ids:", err);
        }
    }

    // NOTE: file inputs are now purely cosmetic (optional) and not processed/uploaded.
    // If you want to remove them from the UI, you can delete the <input type="file"> lines in the JSX.

    const handleSubmitHospital = async (e) => {
        e.preventDefault();
        try {
            const dummyIpfsPath = 'no-file'; // placeholder since IPFS is removed
            await contract.methods.addHospital(hospital.name, hospital.address, hospital.ethAdd.trim(), dummyIpfsPath).send({ from: accounts[0] });
            await updateIds();
            window.alert("Hospital Registered Successfully");
        } catch (error) {
            window.alert("Hospital could not be added. Make sure you are an admin and check input fields.");
            console.error(error);
        }
        
        setHospital({ name: "", address: "", ethAdd: "" });
    }

    const handleSubmitOrg = async (e) => {
        e.preventDefault();
        try {
            const dummyIpfsPath = 'no-file'; // placeholder since IPFS is removed
            await contract.methods.addOrganization(org.name, org.ethAdd.trim(), dummyIpfsPath).send({ from: accounts[0] });
            await updateIds();
            window.alert("Organization Registered Successfully");
        } catch (error) {
            window.alert("Organization Could not be added. Make sure you are an admin and check input fields");
            console.error(error);
        }
        setOrg({ name: "", ethAdd: "" });
    }

    return (
        <>
            <section className="auth-dash-wrapper">
                <div className="container">
                    <div className="section-title">
                        <h2>
                            <TypeAnimation
                                sequence={[
                                    'Admins Dashboard',
                                    2000,
                                    ' Various operations an admin can do.',
                                    1000,
                                ]}
                                wrapper="span"
                                speed={50}
                                style={{ display: 'inline-block' }}
                                repeat={Infinity}
                            />
                        </h2>
                    </div>

                    <div className="get-details-patient">
                        <h4>
                            Add new Hospital
                        </h4>
                        <span className="current-id">
                            {`Current Id : ${currentHospitalId}`}
                        </span>
                        <div>
                            <form onSubmit={handleSubmitHospital}>
                                <div className="row">
                                    <div className="col-md-4 form-group py-1">
                                        <input type="text" name="name" className="form-control1" id="hospital-name" placeholder="Hospital's Name" value={hospital.name} onChange={e => setHospital({ ...hospital, name: e.target.value })} required />
                                    </div>
                                    <div className="col-md-4 form-group py-1">
                                        <input type="text" name="phy-address" className="form-control1" id="phy-address" placeholder="Address of hospital" value={hospital.address} required onChange={e => setHospital({ ...hospital, address: e.target.value })} />
                                    </div>
                                    <div className="col-md-4 form-group py-1">
                                        <input type="text" name="eth-address" className="form-control1" id="ethereum-address-hos" placeholder="Ethereum Address" value={hospital.ethAdd} required onChange={e => setHospital({ ...hospital, ethAdd: e.target.value })} />
                                    </div>
                                    <div className="col-md-4 form-group py-1">
                                        {/* File input kept optional and not processed */}
                                        <input type="file" name="license" className="form-control1" id="license" />
                                    </div>
                                    <div className="col-md-4 form-group mt-3 mt-md-0 py-1">
                                        <button type="submit">Submit</button>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>

                    <div className="get-details-patient">
                        <h4>
                            Add new Organization
                        </h4>
                        <span className="current-id">
                            {`Current Id : ${currentOrgId}`}
                        </span>
                        <div>
                            <form onSubmit={handleSubmitOrg}>
                                <div className="row">
                                    <div className="col-md-4 form-group py-1">
                                        <input type="text" name="name" className="form-control1" id="org-name" placeholder="Organization's Name" value={org.name} onChange={e => setOrg({ ...org, name: e.target.value })} required />
                                    </div>
                                    <div className="col-md-4 form-group py-1">
                                        <input type="text" name="eth" className="form-control1" id="ethereum-address-org" placeholder="Ethereum Address" value={org.ethAdd} onChange={e => setOrg({ ...org, ethAdd: e.target.value })} required />
                                    </div>
                                    <div className="col-md-4 form-group py-1 mx-1">
                                        {/* optional file input; not uploaded anywhere */}
                                        <input type="file" name="license" className="form-control1" id="org-license" />
                                    </div>
                                    <div className="col-md-4 form-group mt-3 mt-md-0 py-1">
                                        <button type="submit">Submit</button>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Admin
