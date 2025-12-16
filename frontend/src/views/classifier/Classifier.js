import React, {useState, useEffect, useRef} from 'react'
import { CContainer, CRow, CCol } from '@coreui/react'
import { CForm, CFormInput, CButton, CFormSelect, CCard, CCardBody, CCardHeader } from '@coreui/react'
import { useEmployeeStore } from 'src/store/employeeStore';
import { CToast, CToaster, CToastHeader, CToastClose, CToastBody } from '@coreui/react';
import { toast } from 'react-hot-toast';
//import { CDatePicker } from '@coreui/react-pro'
//import DateRangePicker from 'src/components/datepicker/DateRangePicker'
//import PayrollTable from 'src/components/payroll/PayrollTable'
import { DatePicker, Space } from 'antd';
import ClassifierTable from 'src/components/table/ClassifierTable'
import classifierAPI from 'src/api/classifier'

const Classifier = () => {
  const [loading, setLoading] = useState(false);
  const [employeeId, setEmployeeId] = useState(null);
  const [processId, setProcessId] = useState(null);
  const [claProcesses, setClaProcesses] = useState([]);
  const [claCategories, setClaCategories] = useState([]);
  const [filteredCategories, setFilteredCategories] = useState([]);
  const [categoryId, setCategoryId] = useState(null);
  const [count, setCount] = useState(0);
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [tableData, setTableData] = useState([]);
  const [totalPrice, setTotalPrice] = useState(0);
  //const [toast, addToast] = useState();
  //const toaster = useRef(null);
  
  const employees = useEmployeeStore(state => state.employees);
  
  useEffect(() => {
    // Only load data when employees are available
    if (employees && employees.length > 0) {
      loadData();
    }
    loadTableData();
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

  const formatDate = (date) => {
    const d = new Date(date);
    const formatted =
      d.getFullYear() +
      "-" +
      String(d.getMonth() + 1).padStart(2, "0") +
      "-" +
      String(d.getDate()).padStart(2, "0");
    return formatted;
  }

  const loadTableData = async () => {
    try{
      //setLoading(true);
      let calculatedTotalPrice = 0;
      // const date = {
      //   startDate: startDate ? formatDate(startDate) : new Date().toISOString().split('T')[0],
      //   endDate: endDate ? formatDate(endDate) : new Date().toISOString().split('T')[0]
      // };
      const date = {
        startDate: startDate,
        endDate: endDate
      }
      console.log('date---------', date);
      const classifiers = await classifierAPI.getClassifiers(date);
      const newTableData = [];
      
      classifiers.forEach(classifier => {
        const existingItem = newTableData.find(item => item.date === classifier.created_at);
        calculatedTotalPrice += (classifier.price * classifier.count);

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
      loadTableData();
    } else {
      toast.error('FAILED');
      //addToast(ToastError());
    }
  }
  
  return (
    <CContainer>
      <CCard className="mb-4">
        <CCardHeader><h3>Claseadora</h3></CCardHeader>
        <CCardBody>
          <CForm onSubmit={handleSubmit}>
            <CRow>
              <CCol lg={3}>
                <CFormSelect label="Claseadora" onChange={(e) => setEmployeeId(Number(e.target.value))}>
                  {
                    employees.length > 0 && employees.map((employee) => (
                      <option key={employee.id} value={employee.id}>{employee.username}</option>
                    ))
                  }
                </CFormSelect>
              </CCol>
              <CCol lg={3}>
                <CFormSelect label="Articulos Pulidos" onChange={(e) => setProcessId(Number(e.target.value))}>
                  {
                    claProcesses.length > 0 && claProcesses.map((claProcess) => (
                      <option key={claProcess.id} value={claProcess.id}>{claProcess.name}</option>
                    ))
                  }
                </CFormSelect>
              </CCol>
              <CCol lg={3}>
                <CFormSelect label="Cuantos Articulos" onChange={(e) => setCategoryId(Number(e.target.value))}>
                  {
                    filteredCategories.length > 0 && filteredCategories.map((category) => (
                      <option key={category.id} value={category.id}>{category.name}</option>
                    ))
                  }
                </CFormSelect>
              </CCol>
              <CCol lg={2}>
                <CFormInput type="number" label="Cantidad" min="0" onChange={(e) => setCount(Number(e.target.value))}/>
              </CCol>
              <CCol lg={1}>
                <CButton color="primary" className="mt-4" variant="outline" size="md" type="submit">Add</CButton>
              </CCol>
            </CRow>
          </CForm>
        </CCardBody>
      </CCard>
      <CRow className="mb-4">
        <CCol lg={3}>
          {/* <DateRangePicker
            startDate={startDate}
            endDate={endDate}
            onStartDateChange={setStartDate}
            onEndDateChange={setEndDate}
            startLabel=""
            endLabel=""
            format="MM/DD/YYYY"
          /> */}
          <DatePicker picker="week" size="large" onChange={(date, dateString) => {
            if (date) {
              setStartDate(date.format('YYYY-MM-DD'));
              setEndDate(date.add(5, 'day').format('YYYY-MM-DD'));
            } else {
              setStartDate(null);
              setEndDate(null);
            }
          }} />
        </CCol>
        <CCol lg={3}>
          <CButton color="primary" variant="outline" size="md" onClick={loadTableData}>Search</CButton>
        </CCol>
        <CCol lg={6} className="text-center">
            <h3>PAGO Total: ${totalPrice.toFixed(2)}</h3>
        </CCol>
        {/* <CCol className="mb-3" sm={6} lg={4}>
          <CDatePicker onChange={(e) => setStartDate(e.target.value)}/>
        </CCol>
        <CCol sm={6} lg={4}>
          <CDatePicker onChange={(e) => setEndDate(e.target.value)}/>
        </CCol> */}
        {/* <PayrollTable /> */}
      </CRow>
      <CRow className="mb-4">
        <ClassifierTable classifierData={tableData} />
      </CRow>
      {/* <CToaster className="p-3" placement="top-center" push={toast} ref={toaster} /> */}
    </CContainer>
  )
}

export default Classifier;