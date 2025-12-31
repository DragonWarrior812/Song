import React, {useState, useEffect, useRef} from 'react'
import { CContainer, CRow, CCol } from '@coreui/react'
import { CForm, CFormInput, CButton, CFormSelect, CCard, CCardBody, CCardHeader } from '@coreui/react'
import { useEmployeeStore } from 'src/store/employeeStore';
import { CIcon } from '@coreui/icons-react';
import { cilSave, cilX, cilFile } from '@coreui/icons';
import { toast } from 'react-hot-toast';
//import DateRangePicker from 'src/components/datepicker/DateRangePicker'
//import PayrollTable from 'src/components/payroll/PayrollTable'
import dayjs from 'dayjs';
// import customParseFormat from 'dayjs/plugin/customParseFormat';
import isoWeek from 'dayjs/plugin/isoWeek';
import { CDatePicker } from '@coreui/react-pro'
import '@coreui/coreui-pro/dist/css/coreui.min.css';

import ClassifierTable from 'src/components/table/ClassifierTable';
import classifierAPI from 'src/api/classifier';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
// import customParseFormat from 'dayjs/plugin/customParseFormat';
// dayjs.extend(customParseFormat);
dayjs.extend(isoWeek);

const formatDate = (date) => {
  const d = date || new Date(date);
  const formatted =
    d.getFullYear() +
    "-" +
    String(d.getMonth() + 1).padStart(2, "0") +
    "-" +
    String(d.getDate()).padStart(2, "0");
  return formatted;
}

const Classifier = () => {
  const [loading, setLoading] = useState(false);
  const [employeeId, setEmployeeId] = useState(null);
  const [processId, setProcessId] = useState(null);
  const [claProcesses, setClaProcesses] = useState([]);
  const [claCategories, setClaCategories] = useState([]);
  const [filteredCategories, setFilteredCategories] = useState([]);
  const [categoryId, setCategoryId] = useState(null);
  const [count, setCount] = useState(0);
  const [tableData, setTableData] = useState([]);
  const [totalPrice, setTotalPrice] = useState(0);
  const [totalCount, setTotalCount] = useState(0);
  //const [toast, addToast] = useState();
  //const toaster = useRef(null);
  const [startDate, setStartDate] = useState(formatDate(new Date()));
  const [endDate, setEndDate] = useState(formatDate(new Date()));
  const [searchEmployeeId, setSearchEmployeeId] = useState(0);  
  const employees = useEmployeeStore(state => state.employees);
  
  useEffect(() => {
    // Only load data when employees are available
    if (employees && employees.length > 0) {
      loadData();
    }
    loadTableData(startDate, endDate, searchEmployeeId);
  }, [employees]);  // Re-run when employees changes
  
  // const ToastSuccess = () => {
  //   <CToast autohide={true} visible={true} color="primary" className="text-white align-items-center">
  //     <CToastHeader closeButton>
  //       <strong className="me-auto">Success</strong>
  //     </CToastHeader>
  //     <CToastBody>
  //       <span>Action completed successfully.</span>
  //     </CToastBody>
  //   </CToast>
  // }

  // const ToastError = () => {
  //   <CToast autohide={true} visible={true} color="danger" className="text-white align-items-center">
  //     <CToastHeader closeButton>
  //       <strong className="me-auto">Failed</strong>
  //     </CToastHeader>
  //     <CToastBody>
  //       <span>Action completed failed.</span>
  //     </CToastBody>
  //   </CToast>
  // }
  
  const loadData = async () => {
    setLoading(true);
    try {
      const [claProcesses, claCategories] = await Promise.all([
        classifierAPI.getClaProcesses(),
        classifierAPI.getClaCategories(),
      ]);
      setEmployeeId(Number(employees[0].id));
      setClaProcesses(claProcesses || []);
      setClaCategories(claCategories || []);
      setProcessId(Number(claProcesses[0].id));
      setCategoryId(Number(claCategories[0].id));
      
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  }

  const loadTableData = async (startDate, endDate, employeeId) => {
    let calculatedTotalPrice = 0;
    let calculatedTotalCount = 0;
    
    try{
      //setLoading(true);
      // const date = {
      //   startDate: startDate ? formatDate(startDate) : new Date().toISOString().split('T')[0],
      //   endDate: endDate ? formatDate(endDate) : new Date().toISOString().split('T')[0]
      // };
      const searchParams = {
        startDate: startDate,
        endDate: endDate,
        employeeId: employeeId
      }
      const classifiers = await classifierAPI.getClassifiers(searchParams);
      const newTableData = [];
      
      classifiers.forEach(classifier => {
        const existingItem = newTableData.find(item => item.date === classifier.created_at);
        calculatedTotalPrice += (classifier.price * classifier.count);
        calculatedTotalCount += classifier.count;

        if (existingItem) {
          existingItem.datas.push({
            employee: classifier.username,
            process: classifier.process,
            category: classifier.category,
            count: classifier.count,
            price: classifier.price
          });
        } else {
          newTableData.push({
            date: classifier.created_at,
            datas: [
              {
                employee: classifier.username,
                process: classifier.process,
                category: classifier.category,
                count: classifier.count,
                price: classifier.price
              }
            ]
          });
        }
      });
      //Set state with the new array
      setCount(0);
      setTableData(newTableData);
      setTotalPrice(calculatedTotalPrice);
      setTotalCount(calculatedTotalCount);
    } catch (error) {
      console.error('Error loading table data:', error);
    }
  }

  useEffect(() => {
    const filteredCategories = claCategories.filter(category => category.cla_id === Number(processId));
    setFilteredCategories(filteredCategories);
  }, [processId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = {
      employeeId,
      processId,
      categoryId,
      count
    };

    if(count === 0) {
      toast.error('Quantity is required');
      //addToast(ToastError());
      return;
    }
    const response = await Promise.all([
      classifierAPI.createClassifier(data),
    ]);
    
    if(response[0].status === 200 && response[0].message === 'success') {
      toast.success('SUCCESS');
      //addToast(ToastSuccess());
      setCount(0);
      loadTableData(startDate, endDate, searchEmployeeId);
    } else {
      toast.error('FAILED');
      //addToast(ToastError());
    }
  }
  
  const generatePDF = (tableData) => {
    if (!tableData || tableData.length === 0) {
      toast.error('No data available to export');
      return;
    }
  
    const doc = new jsPDF({
      orientation: 'landscape',
      unit: 'mm',
      format: 'a4'
    });
  
    // Add title
    doc.setFontSize(18);
    doc.setFont(undefined, 'bold');
    doc.text('Claseadora Report', 14, 15);
    
    // Add date range
    doc.setFontSize(12);
    doc.setFont(undefined, 'normal');
    doc.text(`Period: ${startDate} to ${endDate}`, 14, 22);
  
    // Prepare table data
    const tableRows = [];
  
    tableData.forEach((item) => {
      const dateTotal = item.datas.reduce((sum, row) => sum + (row.price * row.count), 0);
  
      item.datas.forEach((row, rowIndex) => {
        const rowData = [
          rowIndex === 0 ? item.date : '',
          row.employee,
          row.process,
          row.category,
          row.count,
          `$${row.price.toFixed(2)}`,
          `$${(row.price * row.count).toFixed(2)}`,
          rowIndex === 0 ? `$${dateTotal.toFixed(2)}` : ''
        ];
        tableRows.push(rowData);
      });
    });
  
    // Add table using autoTable function
    autoTable(doc, {
      startY: 28,
      head: [[
        'DIA',
        'Pulidora',
        'Claseadora',
        'Articulos Pulidos',
        'CANTIDAD',
        'PAGO POR PACA',
        'PAGO TOTAL DE PACAS',
        'TOTAL'
      ]],
      body: tableRows,
      theme: 'grid',
      styles: {
        fontSize: 9,
        cellPadding: 3,
        overflow: 'linebreak',
      },
      headStyles: {
        fillColor: [47, 117, 181],
        textColor: [255, 255, 255],
        fontStyle: 'bold',
        halign: 'center',
      },
      columnStyles: {
        0: { halign: 'center', cellWidth: 25 },
        1: { halign: 'left', cellWidth: 30 },
        2: { halign: 'left', cellWidth: 30 },
        3: { halign: 'left', cellWidth: 40 },
        4: { halign: 'center', cellWidth: 25 },
        5: { halign: 'right', cellWidth: 30 },
        6: { halign: 'right', cellWidth: 35 },
        7: { halign: 'right', cellWidth: 30 },
      },
    });
  
    // Add summary at the bottom
    const finalY = (doc.lastAutoTable?.finalY || 150) + 10;
    doc.setFontSize(12);
    doc.setFont(undefined, 'bold');
    doc.setTextColor(0, 0, 0);
    doc.text(`Total Cantidad: ${totalCount}`, 14, finalY);
    doc.text(`PAGO Total: $${totalPrice.toFixed(2)}`, 150, finalY);
  
    // Save the PDF
    const fileName = `Claseadora_Report_${startDate}_to_${endDate}.pdf`;
    doc.save(fileName);
    
    toast.success('PDF exported successfully!');
  };

  return (
    <CContainer>
      <CCard className="mb-4">
        <CCardHeader><h3>Claseadora</h3></CCardHeader>
        <CCardBody>
          <CForm onSubmit={handleSubmit}>
            <CRow className="mb-4">
              <CCol lg={3}>
                <CFormSelect label="Pulidora" onChange={(e) => setEmployeeId(Number(e.target.value))}>
                  {
                    employees.length > 0 && employees.map((employee) => (
                      <option key={employee.id} value={employee.id}>{employee.username}</option>
                    ))
                  }
                </CFormSelect>
              </CCol>
              <CCol lg={3}>
                <CFormSelect label="Claseadora" onChange={(e) => setProcessId(Number(e.target.value))}>
                  {
                    claProcesses.length > 0 && claProcesses.map((claProcess) => (
                      <option key={claProcess.id} value={claProcess.id}>{claProcess.name}</option>
                    ))
                  }
                </CFormSelect>
              </CCol>
              <CCol lg={3}>
                <CFormSelect label="Articulos Pulidos" onChange={(e) => setCategoryId(Number(e.target.value))}>
                  {
                    filteredCategories.length > 0 && filteredCategories.map((category) => (
                      <option key={category.id} value={category.id}>{category.name}</option>
                    ))
                  }
                </CFormSelect>
              </CCol>
              <CCol lg={3}>
                {/* <CFormSelect label="Cuantos Articulos" onChange={(e) => setCategoryId(Number(e.target.value))}>
                  {
                    filteredCategories.length > 0 && filteredCategories.map((category) => (
                      <option key={category.id} value={category.id}>{category.name}</option>
                    ))
                  }
                </CFormSelect> */}
                <CFormInput type="number" label="Cantidad" min="0" value={count} onChange={(e) => setCount(Number(e.target.value))}/>
              </CCol>
            </CRow>
            <CRow className="mb-4">
              <CCol lg={2}>
                <CButton color="primary" className="mt-4" variant="outline" size="lg" type="submit"><CIcon icon={cilSave} />&nbsp;Save</CButton>
              </CCol>
            </CRow>
          </CForm>
        </CCardBody>
      </CCard>
      <CRow className="mb-4">
        <CCol lg={2}>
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
                const weekStart = dayjs(`${year}-01-01`).isoWeek(weekNumber).startOf('isoWeek');
                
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
        <CCol lg={2}>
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
        <CCol lg={2}>
          <CButton color="success" variant="outline" size="md" onClick={() => generatePDF(tableData)}><CIcon icon={cilFile} />&nbsp;Export to PDF</CButton>
        </CCol>
        <CCol lg={3} style={{textAlign: 'right'}}>
            <h3>Total Cantidad: {totalCount}</h3>
        </CCol>
        {/* <CCol lg={3}>
          <CButton color="primary" variant="outline" size="md" onClick={loadTableData}>Search</CButton>
        </CCol> */}
        <CCol lg={3} style={{textAlign: 'right'}}>
            <h3>PAGO Total: ${totalPrice.toFixed(2)}</h3>
        </CCol>
      </CRow>
      <CRow className="mb-4">
        <ClassifierTable classifierData={tableData} />
      </CRow>
      {/* <CToaster className="p-3" placement="top-center" push={toast} ref={toaster} /> */}
    </CContainer>
  )
}

export default Classifier;