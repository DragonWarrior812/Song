import React, { useState, useEffect } from 'react';
import { CContainer, CRow, CCol, CCard, CCardBody, CCardHeader } from '@coreui/react';
import { CForm, CFormInput, CFormSelect, CButton } from '@coreui/react';
import { CTable } from '@coreui/react';
import { employeeAPI } from '../../api/employee';
import { toast } from 'react-hot-toast';
import { CIcon } from '@coreui/icons-react';
import { cilTrash, cilSave, cilX, cilFile } from '@coreui/icons';
import { useEmployeeStore } from '../../store/employeeStore';
import { IMaskMixin } from 'react-imask';

const PhoneInput = IMaskMixin(({ inputRef, ...props }) => (
    <CFormInput
      {...props}
      ref={inputRef} // bind internal input
    />
));

const Employee = () => {
    const [role, setRole] = useState('user');
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [address, setAddress] = useState('');
    const [phone, setPhone] = useState('');
    const [password, setPassword] = useState('');
    const [employees, setEmployees] = useState([]);
    const [items, setItems] = useState([]);
    
    const setEmployeesStore = useEmployeeStore(state => state.setEmployeesStore);
    // Ensure fields are empty on component mount
    useEffect(() => {
        setUsername('');
        setEmail('');
        setAddress('');
        setPhone('');
        setPassword('');
        setRole('user');
    }, []);

    const fetchEmployees = async () => {
        try {
            const response = await employeeAPI.getEmployees();
            // Check if response is an array or wrapped in an object
            const employeesList = Array.isArray(response) ? response : (response.employees || []);
            setEmployees(employeesList);
            setEmployeesStore(employeesList);
        } catch (error) {
            console.error('Error fetching employees:', error);
            toast.error('Failed to fetch employees');
        }
    }
    
    useEffect(() => {
        fetchEmployees();
    }, []);

    useEffect(() => {
        const tableItems = employees.map((employee, index) => ({
            number: index + 1,
            id: employee.id,
            username: employee.username,
            email: employee.email,
            role: employee.role,
            phone: employee.phone || '',
            address: employee.address || '',
            actions: (
                <CButton 
                    color="danger"
                    variant="outline"
                    type="button"
                    size="sm"
                    onClick={() => handleDelete(employee.id)}
                >
                    <CIcon icon={cilTrash} /> Delete
                </CButton>
            ),
            _cellProps: { id: { scope: 'row' } },
        }));
        setItems(tableItems);
    }, [employees]);

    const columns = [
        {
            key: 'number',
            label: 'No.',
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
            key: 'role',
            label: 'Role',
            _props: { scope: 'col' },
        },
        {
            key: 'address',
            label: 'Address',
            _props: { scope: 'col' },
        },
        {
            key: 'actions',
            label: 'Actions',
            _props: { scope: 'col' },
        }
    ]

    const handleDelete = async (id) => {
        const response = await employeeAPI.deleteEmployee(id);
        if (response.status === 200) {
            toast.success(response.message);
            fetchEmployees();
        } else {
            toast.error(response.message);
        }
    }

    const handleRegister = async () => {
        if (username === '' || email === '' || address === '' || phone === '' || password === '' || role === '') {
            toast.error('Please fill all fields');
            return;
        }
        const credentials = {
            username: username,
            email: email,
            address: address,
            phone: phone,
            password: password,
            role: role,
        }
        console.log('credentials', credentials);
        try {
            const response = await employeeAPI.createEmployee(credentials);
            if (response.status === 200) {
                toast.success(response.message);
                handleCancel(); // Clear form after successful creation
                fetchEmployees();
            } else if (response.status === 400) {
                toast.error(response.message);
            } else {
                toast.error(response.message);
            }
        } catch (error) {
            toast.error(error.message);
        }
    }
    
    const handleCancel = () => {
        setUsername('');
        setEmail('');
        setAddress('');
        setPhone('');
        setPassword('');
        setRole('user');
    }

    return (
        <CContainer>
            <CCard className="mb-4">
                <CCardHeader><h3>User</h3></CCardHeader>
                <CCardBody>
                    <CForm autoComplete="off">
                        <CRow className="mb-3">
                            <CCol lg={6}>
                                <CFormInput 
                                    type="text" 
                                    label="Username" 
                                    value={username} 
                                    autoComplete="off"
                                    onChange={(e) => {
                                        setUsername(e.target.value);
                                    }} 
                                />
                            </CCol>
                            <CCol lg={6}>
                                <CFormInput 
                                    type="text" 
                                    label="Email" 
                                    value={email} 
                                    placeholder="email@gmail.com" 
                                    autoComplete="off"
                                    onChange={(e) => {
                                        setEmail(e.target.value);
                                    }} 
                                />
                            </CCol>
                        </CRow>
                        <CRow className="mb-3">
                            <CCol lg={6}>
                                <CFormInput 
                                    type="text" 
                                    label="Address" 
                                    value={address} 
                                    autoComplete="off"
                                    onChange={(e) => {
                                        setAddress(e.target.value);
                                    }} 
                                />
                            </CCol>
                            <CCol lg={6}>
                                <PhoneInput 
                                    type="text" 
                                    label="Phone" 
                                    value={phone} 
                                    mask="+1(000)-0000"
                                    onChange={(e) => {
                                        setPhone(e.target.value);
                                    }} 
                                />
                            </CCol>
                        </CRow>
                        <CRow className="mb-3">
                            <CCol lg={6}>
                                <CFormInput 
                                    type="password" 
                                    label="Password" 
                                    value={password} 
                                    autoComplete="new-password"
                                    onChange={(e) => {
                                        setPassword(e.target.value);
                                    }} 
                                />
                            </CCol>
                            <CCol lg={6}>
                                <CFormSelect 
                                    type="text" 
                                    label="Role" 
                                    value={role} 
                                    onChange={(e) => {
                                        setRole(e.target.value);
                                    }}
                                >
                                    <option value="admin">admin</option>
                                    <option value="user">user</option>
                                </CFormSelect>
                            </CCol>
                        </CRow>
                        <CRow>
                            <CCol lg={12}>
                                <CButton color="primary" variant="outline" type="submit" size="lg" onClick={handleRegister}><CIcon icon={cilSave} /> Save</CButton>
                                <CButton style={{ marginLeft: '20px' }} color="danger" variant="outline" type="button" onClick={() => handleCancel()} size="lg"><CIcon icon={cilX} /> Cancel</CButton>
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