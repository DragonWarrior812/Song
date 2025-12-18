import React from 'react';
import { CContainer, CRow, CCol, CCard, CCardBody, CCardHeader} from '@coreui/react';
import { CForm, CFormInput, CFormSelect, CButton } from '@coreui/react';
import { useEmployeeStore } from '../../store/employeeStore';
import { productAPI } from '../../api/product';
import { useState, useEffect } from 'react';
//import DatePicker from '../../components/datepicker/DatePicker';
import ProductTable from '../../components/table/ProductTable';
import { DatePicker, Space } from 'antd';
import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';
import { toast } from 'react-toastify';
dayjs.extend(customParseFormat);

const Production = () => {
    const [categories, setCategories] = useState([]);
    const [startDate, setStartDate] = useState(null);
    const [endDate, setEndDate] = useState(null);
    const [searchEmployeeId, setSearchEmployeeId] = useState(0);
    const [products, setProducts] = useState([]);
    const [dobladora, setDobladora] = useState('');
    const [productDate, setProductDate] = useState(new Date().toISOString().split('T')[0]);
    const [categoryId, setCategoryId] = useState(0);
    const [quantity, setQuantity] = useState(0);
    const [position, setPosition] = useState('');

    const employees = useEmployeeStore(state => state.employees);
    
    useEffect(() => {
        fetchProducts();
        loadTableData();
    }, []);

    const fetchProducts = async () => {
        const newCategories = await productAPI.getCategories();
        setCategories(newCategories);
    }

    const loadTableData = async (startDate, endDate, employeeId) => {
        const searchParams = {
            startDate: startDate,
            endDate: endDate,
            employeeId: employeeId
        }
        try{
            const results = await productAPI.getProducts(searchParams);
            const newTableData = [];
            results.forEach(result => {
                const existingItem = newTableData.find(item => item.date === result.created_at);
                
                if(existingItem) {
                    existingItem.datas.push({
                        categoryId: result.categoryId,
                        quantity: result.quantity
                    });
                } else {
                    newTableData.push({
                        date: result.created_at,
                        datas:[{
                            categoryId: result.categoryId,
                            quantity: result.quantity
                        }]
                    });
                }
            });
            setProducts(newTableData || []);
        } catch(error) {
            console.log(error);
        }
        
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        const data = {
            employeeId: searchEmployeeId,
            dobladora: dobladora,
            productDate: productDate,
            categoryId: categoryId,
            quantity: quantity,
            position: position
        }
        const response = await productAPI.createProduct(data);
        console.log('response---------------', response.status);
        if(response.status === 200 && response.message === 'success') {
            toast.success('SUCCESS');
            loadTableData(startDate, endDate, searchEmployeeId);
        } else {
            toast.error('FAILED');
        }
    }

    // const formatDate = (date) => {
    //     const [year, month, day] = date.split('-');
    //     return `${month}-${day}`;
    // }
    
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
                                        <CFormSelect type="text" label="Nombre de Pulidora" onChange={(e) => {
                                            e.preventDefault();
                                            const newSearchEmployeeId = Number(e.target.value);
                                            setSearchEmployeeId(newSearchEmployeeId); 
                                        }}>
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
                                        <CFormInput type="text" label="Nombre de dobladora" onChange={(e) => {
                                            e.preventDefault();
                                            const newDobladora = e.target.value;
                                            setDobladora(newDobladora);
                                        }}/>
                                    </CCol>
                                </CRow>
                                <CRow className="mb-4">
                                    <CCol lg={12}>
                                        <CFormInput type="date" label="Fecha de Cierre" onChange={(e) => {
                                            e.preventDefault();
                                            const newDate = e.target.value;
                                            setProductDate(newDate);
                                        }}/>
                                    </CCol>
                                </CRow>
                            </CCol>
                            <CCol lg={6}>
                                <CRow className="mb-4">
                                    <CCol lg={12}>
                                        <CFormSelect label="Articulos" onChange={(e) => {
                                            e.preventDefault();
                                            const newCategoryId = Number(e.target.value);
                                            setCategoryId(newCategoryId);
                                        }}>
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
                                        <CFormInput type="number" label="Cantidad" min="0" onChange = {(e) => {
                                            e.preventDefault();
                                            const newQuantity = Number(e.target.value);
                                            setQuantity(newQuantity);
                                        }}/>
                                    </CCol>
                                </CRow>
                                <CRow className="mb-4">
                                    <CCol lg={12}>
                                        <CFormInput type="text" label="Lugar de la Carga" onChange = {(e) => {
                                            e.preventDefault();
                                            const newPosition = e.target.value;
                                            setPosition(newPosition);
                                        }}/>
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
                <CCol lg={2} className="mb-4">
                    <DatePicker defaultValue={dayjs()} picker="week" size="large" onChange={(date, dateString) => {
                        if (date) {
                            const newStartDate = date.format('YYYY-MM-DD');
                            const newEndDate = date.add(5, 'day').format('YYYY-MM-DD');
                            setStartDate(newStartDate);
                            setEndDate(newEndDate);
                            loadTableData(newStartDate, newEndDate, searchEmployeeId);
                          } else {
                            setStartDate(null);
                            setEndDate(null);
                            loadTableData(null, null, searchEmployeeId);
                          }
                    }} />
                </CCol>
                <CCol lg={2} className="mb-4">
                    <CFormSelect defaultValue={0} onChange={(e) => {
                        e.preventDefault();
                        const newSearchEmployeeId = Number(e.target.value);
                        setSearchEmployeeId(newSearchEmployeeId); 
                        loadTableData(startDate, endDate, newSearchEmployeeId);
                    }}>
                        <option key="0" value="0">All Employees</option>
                        {
                            employees.length > 0 && employees.map((employee) => (
                                <option key={employee.id} value={employee.id}>{employee.username}</option>
                            ))
                        }
                    </CFormSelect>
                </CCol>
                <CCol lg={8} style={{textAlign: 'right'}}>
                    <CButton color="success" variant="outline" type="button" onClick={() => {}} size="md">Export to PDF</CButton>
                </CCol>
            </CRow>
            <CRow>
                <CCol lg={12}>
                    <ProductTable products={products} categories={categories} />
                </CCol>
            </CRow>
        </CContainer>
    );
};

export default Production;