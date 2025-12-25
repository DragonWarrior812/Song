import React, { useState, useEffect } from 'react'
import { trailsAPI } from 'src/api/trails';
import { CContainer, CRow, CCol, CFormSelect } from '@coreui/react';
//import { DatePicker } from 'antd';
import { CDatePicker } from '@coreui/react-pro';
import '@coreui/coreui-pro/dist/css/coreui.min.css'; // Import CoreUI PRO CSS
import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';
dayjs.extend(customParseFormat);

const Trails = () => {
    const [status, setStatus] = useState(null);
    const [supplier, setSupplier] = useState(null);
    const [statusList, setStatusList] = useState([]);
    const [supplierList, setSupplierList] = useState([]);
    const [date, setDate] = useState(null);
    useEffect(() => {
        const loadData = async () => {
            const [statusList, supplierList] = await Promise.all([
                trailsAPI.getStatuses(),
                trailsAPI.getSuppliers()
            ]);
            setStatusList(statusList);
            setSupplierList(supplierList);
        }
        loadData();
    }, []);

    return (
        <CContainer>
            <CRow>
                <CCol lg={3}>
                    <CFormSelect label="Status" value={status} onChange={(e) => setStatus(e.target.value)}>
                        {statusList.map(status => (
                            <option key={status.id} value={status.id}>{status.name}</option>
                        ))}
                    </CFormSelect>
                </CCol>
                <CCol lg={3}>
                    <CFormSelect label="Supplier" value={supplier} onChange={(e) => setSupplier(e.target.value)}>   
                        {supplierList.map(supplier => (
                            <option key={supplier.id} value={supplier.id}>{supplier.name}</option>
                        ))}
                    </CFormSelect>
                </CCol>
                <CCol lg={3}>
                    {/* <DatePicker defaultValue={dayjs()} picker="month" size="large" style={{ width: '100%' }} onChange={(date, dateString) => {
                        if (date) {
                            setDate(date.format('YYYY-MM'));
                        } else {
                            setDate(null);
                        }
                    }} /> */}
                    <CDatePicker label="Month Picker" locale="en-US"  selectionType="month"/>
                </CCol>
            </CRow>
            <CRow>
                <CCol lg={12}>
            
                </CCol>
            </CRow>
        </CContainer>
    )
}

export default Trails