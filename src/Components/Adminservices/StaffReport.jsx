import React, { useEffect, useState } from 'react'
import ServiceHeader from '../ServiceHeader'
import axios from 'axios';
import { Table } from '@mui/material';


const StaffReport = () => {

    const [getStaffReport, setStaffReport] = useState([]);

    const token = localStorage.getItem("accessToken")

    const fetchStaffData = async () => {
        try {
            const response = await axios({
                url: 'http://localhost:2525/jwt-security/staff/report',
                method: 'get',
                headers: {
                    Authorization: "Bearer " + token
                }
            });

            if (response?.data?.status) {
                setStaffReport(response?.data?.data);
            }


        } catch (error) {
            console.error("Error fetching data:", error);
        }
    };



    useEffect(() => {
        fetchStaffData();
    }, [token]);


    return (
        <>
            <ServiceHeader />
            <div className='table-top-margin'>
                {
                    getStaffReport?.length > 0 && (
                        <>
                            <Table aria-label="staff report table">
                                <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>Full Name</th>
                                        <th>Email</th>
                                        <th>Created Date</th>
                                        <th>Updated Date</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {getStaffReport.map((staff) => (
                                        <tr key={staff.id}>
                                            <td>{staff?.id}</td>
                                            <td>{staff?.fullName}</td>
                                            <td>{staff?.email}</td>
                                            <td>{new Date(staff.createdDate).toLocaleString()}</td>
                                            <td>{new Date(staff.updatedDate).toLocaleString()}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </Table>
                        </>
                    )
                }

            </div>

        </>
    )
}

export default StaffReport
