import React from 'react';
import { Table } from 'antd';
import { CContainer, CRow, CCol, CCard, CCardBody, CCardHeader } from '@coreui/react';
import { CForm, CFormInput, CFormSelect, CButton } from '@coreui/react';
import { CTable, CTableHead, CTableBody, CTableHeaderCell, CTableRow, CTableDataCell } from '@coreui/react';

const Employee = () => {
    const columns = [
        {
            key: 'id',
            label: '#',
            _props: { scope: 'col' },
        },
        {
            key: 'username',
            label: 'Username',
            _props: { scope: 'col' },
        },
        {
            key: 'email',
            label: 'Email',
            _props: { scope: 'col' },
        },
        {
            key: 'phone',
            label: 'Phone',
            _props: { scope: 'col' },
        },
        {
            key: 'address',
            label: 'Address',
            _props: { scope: 'col' },
        },
        {
            key: 'city',
            label: 'City',
            _props: { scope: 'col' },
        },
        {
            key: 'actions',
            label: 'Actions',
            _props: { scope: 'col' },
        }
    ]
    
    const items = [
        {
            id: 1,
            username: 'Mark',
            email: 'mark@example.com',
            phone: '1234567890',
            address: '123 Main St',
            city: 'Anytown',
            actions: <CButton color="danger" variant="outline" type="button" size="sm">Delete</CButton>,
            _cellProps: { id: { scope: 'row' } },
        },
        {
            id: 2,
            username: 'Jacob',
            email: 'jacob@example.com',
            phone: '1234567890',
            address: '123 Main St',
            city: 'Anytown',
            actions: <CButton color="danger" variant="outline" type="button" size="sm">Delete</CButton>,
            _cellProps: { id: { scope: 'row' } },
        },
        {
            id: 3,
            username: 'Larry',
            email: 'larry@example.com',
            phone: '1234567890',
            address: '123 Main St',
            city: 'Anytown',
            actions: <CButton color="danger" variant="outline" type="button" size="sm">Delete</CButton>,
            _cellProps: { id: { scope: 'row' } },
        },
    ];

    const handleSave = () => {
        console.log('save');
    }
    const handleCancel = () => {
        console.log('cancel');
    }

    return (
        <CContainer>
            <CCard className="mb-4">
                <CCardHeader><h3>Employee</h3></CCardHeader>
                <CCardBody>
                    <CForm>
                        <CRow>
                            <CCol lg={6}>
                                <CFormInput type="text" label="First Name" />
                            </CCol>
                            <CCol lg={6}>   
                                <CFormInput type="text" label="Last Name" />
                            </CCol>
                        </CRow>
                        <CRow>
                            <CCol lg={6}>
                                <CFormInput type="text" label="Email" />
                            </CCol>
                            <CCol lg={6}>
                                <CFormInput type="text" label="Phone" />
                            </CCol>
                        </CRow>
                        <CRow>
                            <CCol lg={6}>
                                <CFormInput type="text" label="Address" />
                            </CCol>
                            <CCol lg={6}>
                                <CFormInput type="text" label="City" />
                            </CCol>
                        </CRow>
                        <CRow className="mt-4">
                            <CCol lg={12}>
                                <CButton color="primary" variant="outline" type="submit" size="lg">Save</CButton>
                                <CButton style={{ marginLeft: '20px' }} color="danger" variant="outline" type="button" onClick={() => {}} size="lg">Cancel</CButton>
                            </CCol>
                        </CRow>
                    </CForm>
                </CCardBody>
            </CCard>
            <CRow>
                <CTable items={items} columns={columns} />
            </CRow>
        </CContainer>
    )
}

export default Employee;