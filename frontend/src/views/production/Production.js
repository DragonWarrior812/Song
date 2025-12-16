import React from 'react';
import { CContainer, CRow, CCol, CCard, CCardBody, CCardHeader} from '@coreui/react';
import { CForm, CFormInput, CFormSelect, CButton } from '@coreui/react';
import { useEmployeeStore } from '../../store/employeeStore';
import { productAPI } from '../../api/product';
import { useState, useEffect } from 'react';
//import DatePicker from 'react-datepicker';
//import 'react-datepicker/dist/react-datepicker.css';
import DatePicker from '../../components/datepicker/DatePicker';
import ProductTable from '../../components/table/ProductTable';

const Production = () => {
    const employees = useEmployeeStore(state => state.employees);
    const [categories, setCategories] = useState([]);
    // const [openDate, setOpenDate] = useState(new Date());
    // const [closeDate, setCloseDate] = useState(new Date());
    const [filterDate, setFilterDate] = useState(new Date());

    useEffect(() => {
        const fetchCategories = async () => {
            const categories = await productAPI.getCategories();
            setCategories(categories);
        }
        fetchCategories();
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('form submitted');
    }

    return (
        <CContainer>
            <CCard className="mb-4">
                <CCardHeader><h3>Control de produccion de Dobladora</h3></CCardHeader>
                <CCardBody>
                    <CForm onSubmit={handleSubmit} className="row">
                        <CRow>
                            <CCol lg={6}>
                                <CRow className="mb-4">
                                    <CCol lg={12}>
                                        <CFormInput type="date" label="Fecha de Apertura" />
                                    </CCol>
                                </CRow>
                                <CRow className="mb-4">
                                    <CCol lg={12}>
                                        <CFormSelect type="text" label="Nombre de Pulidora" placeholder="Nombre de Pulidora">
                                            {
                                                employees.length > 0 && employees.map((employee) => (
                                                    <option key={employee.id} value={employee.id}>{employee.username}</option>
                                                ))
                                            }
                                        </CFormSelect>
                                    </CCol>
                                </CRow>
                                <CRow className="mb-4">
                                    <CCol lg={12}>
                                        <CFormInput type="date" label="Fecha de Cierre" />
                                    </CCol>
                                </CRow>
                            </CCol>
                            <CCol lg={6}>
                                <CRow className="mb-4">
                                    <CCol lg={12}>
                                        <CFormSelect label="Articulos">
                                            {
                                                categories.length > 0 && categories.map((category) => (
                                                    <option key={category.id} value={category.id}>{category.name}</option>
                                                ))
                                            }
                                        </CFormSelect>
                                    </CCol>
                                </CRow>
                                <CRow className="mb-4">
                                    <CCol lg={12}>
                                        <CFormInput type="number" label="Cantidad" min="0"/>
                                    </CCol>
                                </CRow>
                                <CRow className="mb-4">
                                    <CCol lg={12}>
                                        <CFormInput type="text" label="Lugar de la Carga" />
                                    </CCol>
                                </CRow>
                            </CCol>
                        </CRow>
                        <CRow>
                            <CCol lg={12}>
                                <CButton color="primary" variant="outline" type="submit" size="lg">Save</CButton>
                                <CButton style={{ marginLeft: '20px' }} color="danger" variant="outline" type="button" onClick={() => {}} size="lg">Cancel</CButton>
                            </CCol>
                        </CRow>
                    </CForm>
                </CCardBody>
            </CCard>
            <CRow>
                <CCol lg={3} className="mb-4">
                    {/* <DatePicker 
                        selected = {filterDate}  
                        onChange={(date) => setFilterDate(date)} 
                        dateFormat="yyyy-MM-dd" 
                        className="form-control"
                    /> */}
                    <DatePicker 
                        value={filterDate}
                        onChange={setFilterDate}
                        label="Select Date"
                        placeholder="Select Date"
                        format="yyyy-MM-dd"
                        clearable
                    />
                </CCol>
            </CRow>
            <CRow>
                {/* <CCol lg={12}>
                    <ProductTable />
                </CCol> */}
            </CRow>
        </CContainer>
    );
};

export default Production;