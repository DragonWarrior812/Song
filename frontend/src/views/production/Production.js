import React from 'react';
import { CContainer, CRow, CCol, CCard, CCardBody, CCardHeader} from '@coreui/react';
import { CForm, CFormInput, CFormSelect, CButton } from '@coreui/react';
import { CIcon } from '@coreui/icons-react';
import { cilSave, cilX, cilFile } from '@coreui/icons';
import { useEmployeeStore } from '../../store/employeeStore';
import { productAPI } from '../../api/product';
import { useState, useEffect } from 'react';
import ProductTable from '../../components/table/ProductTable';
//import { DatePicker } from 'antd';
import dayjs from 'dayjs';
// import customParseFormat from 'dayjs/plugin/customParseFormat';
import isoWeek from 'dayjs/plugin/isoWeek';
import { CDatePicker } from '@coreui/react-pro'
import '@coreui/coreui-pro/dist/css/coreui.min.css';
import { toast } from 'react-hot-toast';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
//dayjs.extend(customParseFormat);
dayjs.extend(isoWeek);

const Production = () => {
    const [categories, setCategories] = useState([]);
    const [startDate, setStartDate] = useState(null);
    const [endDate, setEndDate] = useState(null);
    const [products, setProducts] = useState([]);
    const [dobladora, setDobladora] = useState('');
    const [productDate, setProductDate] = useState(new Date().toISOString().split('T')[0]);
    const [categoryId, setCategoryId] = useState(0);
    const [quantity, setQuantity] = useState(0);
    const [position, setPosition] = useState('');
    
    const employees = useEmployeeStore(state => state.employees);
    const [employeeId, setEmployeeId] = useState(employees[0].id);
    const [searchEmployeeId, setSearchEmployeeId] = useState(0);
    
    useEffect(() => {
        // if(employees && employees.length > 0) {
        //     setEmployeeId(employees[0].id);
        // }
        fetchProducts();
        loadTableData(startDate, endDate, searchEmployeeId);
    }, []);

    const getEmployeeName = (searchEmployeeId) => {
        if (!searchEmployeeId || !employees || employees.length === 0) {
            return '';
        }
        const employee = employees.find(emp => Number(emp.id) === Number(searchEmployeeId));
        return employee ? employee.username : '';
    }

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
        if(dobladora === '') {
            toast.error('Dobladora is required');
            return;
        }
        
        if(productDate === '') {
            toast.error('Product date is required');
            return;
        }
        if(quantity === 0) {
            toast.error('Cantidad is required');
            return;
        }
        if(position === '') {
            toast.error('Lugar de la Carga is required');
            return;
        }
        const data = {
            employeeId: employeeId,
            dobladora: dobladora,
            created_at: productDate,
            categoryId: categoryId,
            quantity: quantity,
            position: position
        }
        const response = await productAPI.createProduct(data);
        
        if(response.status === 200 && response.message === 'success') {
            toast.success('SUCCESS');
            setSearchEmployeeId(employeeId);
            loadTableData(startDate, endDate, employeeId);
        } else {
            toast.error('FAILED');
        }
    }

    const clearForm = () => {
        setDobladora('');
        setCategoryId(0);
        setQuantity(0);
        setPosition('');
        setEmployeeId(employees[0].id);
    }

    const generatePDF = (products, categories) => {
        if (!products || products.length === 0) {
            toast.error('No data available to export');
            return;
        }
        
        const doc = new jsPDF({
            orientation: 'landscape',
            unit: 'mm',
            format: 'a4'
        });
        
        // Header
        doc.setFontSize(16);
        doc.text('Control de produccion de Dobladora', 14, 15);
        doc.setFontSize(10);
        doc.text('Fecha: ' + new Date().toLocaleDateString(), 14, 22);
        doc.text('Pulidora: ' + getEmployeeName(searchEmployeeId), 14, 28);
        // Calculate totals
        const totalMap = products.reduce((acc, dateGroup) => {
            dateGroup.datas.forEach((data) => {
                acc[data.categoryId] = (acc[data.categoryId] || 0) + (data.quantity || 0);
            });
            return acc;
        }, {});
        
        const grandTotal = Object.values(totalMap).reduce((sum, val) => sum + val, 0);
        
        // Prepare table data
        const tableData = products.map((dateGroup) => {
            const dataMap = dateGroup.datas.reduce((acc, data) => {
                acc[data.categoryId] = data.quantity;
                return acc;
            }, {});
            
            const total = dateGroup.datas.reduce((sum, data) => sum + data.quantity, 0);
            
            const row = [dateGroup.date];
            categories.forEach((category) => {
                row.push(dataMap[category.id] || 0);
            });
            row.push(total);
            
            return row;
        });
        
        // Add totals row
        const totalsRow = [''];
        categories.forEach((category) => {
            totalsRow.push(totalMap[category.id] || 0);
        });
        totalsRow.push(grandTotal);
        tableData.push(totalsRow);
        
        // Prepare column headers
        const headers = ['Date'];
        categories.forEach((category) => {
            headers.push(category.name);
        });
        headers.push('Total');
        
        // Generate table
        autoTable(doc, {
            startY: 32,
            head: [headers],
            body: tableData,
            theme: 'grid',
            headStyles: {
                fillColor: [47, 117, 181], // #2F75B5
                textColor: 255,
                fontStyle: 'bold',
                halign: 'center'
            },
            bodyStyles: {
                halign: 'center'
            },
            columnStyles: {
                0: { halign: 'left' }, // Date column left aligned
                [headers.length - 1]: { fontStyle: 'bold' } // Total column bold
            },
            styles: {
                fontSize: 9,
                cellPadding: 3
            },
            didParseCell: function (data) {
                // Make totals row bold
                if (data.row.index === tableData.length - 1) {
                    data.cell.styles.fontStyle = 'bold';
                }
            }
        })
        
        // Save PDF
        doc.save('Control_de_produccion_Dobladora_' + new Date().toISOString().split('T')[0] + '.pdf');
        toast.success('PDF exported successfully');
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
                                        <CFormSelect type="text" label="Nombre de Pulidora" value={employeeId} onChange={(e) => {
                                            e.preventDefault();
                                            const newEmployeeId = Number(e.target.value);
                                            setEmployeeId(newEmployeeId); 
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
                                        <CFormInput type="text" label="Nombre de dobladora" value={dobladora} onChange={(e) => {
                                            e.preventDefault();
                                            const newDobladora = e.target.value;
                                            setDobladora(newDobladora);
                                        }}/>
                                    </CCol>
                                </CRow>
                                <CRow className="mb-4">
                                    <CCol lg={12}>
                                        {/* <CFormInput type="date" label="Fecha de Cierre" defaultValue={dayjs().format('YYYY-MM-DD')} onChange={(e) => {
                                            e.preventDefault();
                                            const newDate = e.target.value;
                                            setProductDate(dayjs(newDate).format('YYYY-MM-DD'));
                                        }}/> */}
                                        <CDatePicker label="Fecha de Cierre" locale="en-US" onDateChange={(date) => {
                                            //alert(dayjs(date).format('YYYY-MM-DD'));
                                            const newDate = dayjs(date).format('YYYY-MM-DD');
                                            setProductDate(newDate);
                                        }}/>
                                    </CCol>
                                </CRow>
                            </CCol>
                            <CCol lg={6}>
                                <CRow className="mb-4">
                                    <CCol lg={12}>
                                        <CFormSelect label="Articulos" value={categoryId} onChange={(e) => {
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
                                        <CFormInput type="number" label="Cantidad" min="0" value={quantity} onChange = {(e) => {
                                            //e.preventDefault();
                                            const newQuantity = Number(e.target.value);
                                            setQuantity(newQuantity);
                                        }}/>
                                    </CCol>
                                </CRow>
                                <CRow className="mb-4">
                                    <CCol lg={12}>
                                        <CFormInput type="text" label="Lugar de la Carga" value={position} onChange = {(e) => {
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
                                <CButton color="primary" variant="outline" type="submit" size="lg"><CIcon icon={cilSave} />&nbsp;Save</CButton>
                                <CButton style={{ marginLeft: '20px' }} color="danger" variant="outline" type="button" onClick={() => clearForm()} size="lg"><CIcon icon={cilX} />&nbsp;Cancel</CButton>
                            </CCol>
                        </CRow>
                    </CForm>
                </CCardBody>
            </CCard>
            <CRow>
                <CCol lg={2} className="mb-4">
                    {/* <DatePicker defaultValue={dayjs()} picker="week" size="large" onChange={(date, dateString) => {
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
                    }} /> */}
                    <CDatePicker
                        locale="en-US" 
                        placeholder="Select Week"
                        selectionType="week"
                        onDateChange={(date) => {
                            if (!date) {
                                setStartDate(null);
                                setEndDate(null);
                                loadTableData(null, null, searchEmployeeId);
                                return;
                            }

                            // Parse week string "2025W51"
                            const weekString = String(date);
                            const weekMatch = weekString.match(/(\d{4})W(\d{1,2})/);
                            
                            if (!weekMatch) {
                                console.error('Invalid week format:', date);
                                toast.error('Invalid week format');
                                return;
                            }

                            const year = parseInt(weekMatch[1], 10);
                            const weekNumber = parseInt(weekMatch[2], 10);

                            // Get Monday of the specified week
                            const weekStart = dayjs().year(year).isoWeek(weekNumber).startOf('isoWeek');
                            
                            // Get Saturday (5 days from Monday) - for Monday to Saturday week
                            const weekEnd = weekStart.add(5, 'day');
                            
                            const newStartDate = weekStart.format('YYYY-MM-DD');
                            const newEndDate = weekEnd.format('YYYY-MM-DD');
                            
                            console.log(`Week ${weekNumber} of ${year}:`, newStartDate, 'to', newEndDate);
                            
                            setStartDate(newStartDate);
                            setEndDate(newEndDate);
                            loadTableData(newStartDate, newEndDate, searchEmployeeId);
                        }}
                    />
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
                <CCol lg={8} style={{textAlign: 'right'}} className="mb-4">
                    <CButton color="success" variant="outline" type="button" onClick={() => generatePDF(products, categories)} size="md"><CIcon icon={cilFile} />&nbsp;Export to PDF</CButton>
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