import React, { useState, useEffect } from 'react'
import { trailsAPI } from 'src/api/trails';
import { CContainer, CRow, CCol, CFormSelect, CCard, CCardHeader, CCardBody, CFormInput, CForm } from '@coreui/react';
import { CDatePicker } from '@coreui/react-pro';
import '@coreui/coreui-pro/dist/css/coreui.min.css'; // Import CoreUI PRO CSS
import { CAvatar, CBadge, CButton, CCollapse, CSmartTable } from '@coreui/react-pro'
import dayjs from 'dayjs';
// import customParseFormat from 'dayjs/plugin/customParseFormat';
// dayjs.extend(customParseFormat);

const getBadge = (status) => {
    switch (status) {
      case 'Active': {
        return 'success'
      }
      case 'Inactive': {
        return 'secondary'
      }
      case 'Pending': {
        return 'warning'
      }
      case 'Banned': {
        return 'danger'
      }
      default: {
        return 'primary'
      }
    }
}

const Trails = () => {
    const [status, setStatus] = useState('All');
    const [supplier, setSupplier] = useState('All');
    const [provider, setProvider] = useState('');
    const [statusList, setStatusList] = useState([]);
    const [supplierList, setSupplierList] = useState([]);
    const [originList, setOriginList] = useState([]);
    const [date, setDate] = useState(dayjs().format('YYYY-MM'));
    const [details, setDetails] = useState([]);
    const [items, setItems] = useState([]);
    const [packagingList, setPackagingList] = useState([]);
    const [packaging, setPackaging] = useState('');
    const [origin, setOrigin] = useState('');
    const [quantity, setQuantity] = useState(0);
    const [weightLbs, setWeightLbs] = useState(0);
    const [invoiceDate, setInvoiceDate] = useState(null);
    const [validatedPo, setValidatedPo] = useState('');
    const [arrivalDate, setArrivalDate] = useState(null);
    const [truckCode, setTruckCode] = useState('');
    const [location, setLocation] = useState('');
    // const columns = [
    //   {
    //     key: 'avatar',
    //     label: '',
    //     filter: false,
    //     sorter: false,
    //   },
    //   {
    //     key: 'name',
    //     _style: { width: '20%' },
    //   },
    //   {
    //     key: 'registered',
    //     sorter: (item1, item2) => {
    //       const a = new Date(item1.registered)
    //       const b = new Date(item2.registered)
    //       return a > b ? 1 : b > a ? -1 : 0
    //     },
    //   },
    //   {
    //     key: 'role',
    //     _style: { width: '20%' },
    //   },
    //   'status',
    //   {
    //     key: 'show_details',
    //     label: '',
    //     _style: { width: '1%' },
    //     filter: false,
    //     sorter: false,
    //   },
    // ]
    const columns = [
      {
        key: 'po_number',
        label: '#PO',
        filter: false,
      },
      {
        key: 'invoice_date',
        label: 'Fecha invoice',
        _style: { width: '10%' },
        filter: false,
      },
      {
        key: 'supplier',
        label: 'Proveedor',
        _style: { width: '10%' },
      },
      {
        key: 'city',
        label: 'Origen',
      },
      {
        key: 'packaging',
        label: 'Presentacio',
      },
      {
        key: 'quantity',
        label: 'Cantidad',
        filter: false,
      },
      {
        key: 'weight_lbs',
        label: 'Libras',
        filter: false,
      },
      {
        key: 'validated_po',
        label: '#PO validacio',
        filter: false,
      },
      {
        key: 'arrival_date',
        label: 'Fecha llegada',
        _style: { width: '10%' },
        filter: false,
      },
      {
        key: 'truck_code',
        label: 'Camion',
        filter: false,
      },
      {
        key: 'location',
        label: 'Locacio',
        filter: false,
      },
      {
        key: 'status',
        label: 'Status',
        filter: false,
        _style: { width: '10%' },
      },
      {
        key: 'show_details',
        label: '',
        filter: false,
        sorter: false,
        _style: { width: '1%' },
      }
    ]
    
    const handleSubmit = (e) => {
      e.preventDefault();
      console.log(invoiceDate);
    }

    const toggleDetails = (id) => {
      const position = details.indexOf(id)
      let newDetails = [...details]
      if (position === -1) {
        newDetails = [...details, id]
      } else {
        newDetails.splice(position, 1)
      }
      setDetails(newDetails)
    }

    useEffect(() => {
      loadData();
      loadTableData();
    }, []);
   
    const loadData = async () => {
      const [statusList, supplierList, originList, packagingList] = await Promise.all([
          trailsAPI.getStatuses(),
          trailsAPI.getSuppliers(),
          trailsAPI.getOrigins(),
          trailsAPI.getPackagings()
      ]);
      setStatusList(statusList);
      setSupplierList(supplierList);
      setOriginList(originList);
      setPackagingList(packagingList);
    }
    const loadTableData = async (status, supplier, date) => {
      const trails = await trailsAPI.getTrails(status, supplier, date);
      setItems(trails);
    }

    return (
        <CContainer>
          <CCard className="mb-4">
            <CCardHeader><h3>Recepcion de trailas</h3></CCardHeader>
              <CCardBody>
                <CForm onSubmit={handleSubmit} className="row">
                    <CRow className="mb-4">
                      <CCol lg={4}>
                          <CDatePicker locale="en-US" label="Fecha invoice" onDateChange={(date) => {
                              setInvoiceDate(dayjs(date).format('YYYY-MM-DD'));
                          }} />
                      </CCol>
                      <CCol lg={4}>
                        <CFormSelect type="text" label="Proveedor" value={provider} onChange={(e) => {   
                            e.preventDefault();
                            const provider = e.target.value;
                            setProvider(provider);
                        }}>
                            {
                              supplierList.length > 0 && supplierList.map((supplier) => (
                                  <option key={supplier.id} value={supplier.id}>{supplier.name}</option>
                              ))
                            }
                        </CFormSelect>
                      </CCol>
                      <CCol lg={4}>
                        <CFormSelect type="text" label="Origen" value={origin} onChange={(e) => {
                            e.preventDefault();
                            const newOrigin = e.target.value;
                            setOrigin(newOrigin);
                        }}>
                            {
                              originList.length > 0 && originList.map((origin) => (
                                  <option key={origin.id} value={origin.id}>{origin.city}</option>
                              ))
                            }
                        </CFormSelect>
                      </CCol>
                  </CRow>
                  <CRow className="mb-4">
                    <CCol lg={4}>
                      <CFormSelect type="text" label="Presentacio" value={packaging} onChange={(e) => {   
                          e.preventDefault();
                          const newPackaging = e.target.value;
                          setPackaging(newPackaging); 
                      }}>
                          {
                            packagingList.length > 0 && packagingList.map((packaging) => (
                                <option key={packaging.id} value={packaging.id}>{packaging.name}</option>
                            ))
                          }
                      </CFormSelect>
                    </CCol>
                    <CCol lg={4}>
                      <CFormInput type="number" label="Cantidad" value={quantity} onChange={(e) => {   
                          e.preventDefault();
                          const newQuantity = Number(e.target.value);
                          setQuantity(newQuantity); 
                      }} min="0" />
                    </CCol>
                    <CCol lg={4}>
                        <CFormInput type="number" label="Libras" value={weightLbs} onChange={(e) => {
                            e.preventDefault();
                            const weightLbs = Number(e.target.value);
                            setWeightLbs(weightLbs); 
                        }} min="0" />
                    </CCol>
                  </CRow>
                  <CRow className="mb-4">
                    <CCol lg={4}>
                        <CFormInput type="text" label="PO validacio" value={validatedPo} onChange={(e) => {
                            e.preventDefault();
                            const validatedPo = e.target.value;
                            setValidatedPo(validatedPo);
                        }} />
                    </CCol>
                    <CCol lg={4}>
                      <CDatePicker locale="en-US" label="Fecha llegada" onDateChange={(date) => {
                          setArrivalDate(dayjs(date).format('YYYY-MM-DD'));
                      }} />
                    </CCol>
                    <CCol lg={4}>
                      <CFormSelect label="Camion" value={truckCode} onChange={(e) => {
                          setTruckCode(e.target.value);
                      }}>
                        {Array.from({ length: 100 }, (_, index) => (
                          <option key={index} value={index+1}>#{index+1}-2025</option>
                        ))}
                      </CFormSelect>
                    </CCol>
                  </CRow>
                  <CRow className="mb-4">
                    <CCol lg={4}>
                      <CButton color="primary" variant="outline" shape="square" size="lg" type="submit" onClick={() => {
                        handleSubmit();
                      }}>
                        Save
                      </CButton>
                    </CCol>
                  </CRow>
                </CForm>
              </CCardBody>
            </CCard>
            <CRow>
                <CCol lg={3}>
                  <CFormSelect label="Status" value={status} onChange={(e) => {
                      e.preventDefault();
                      const newStatus = e.target.value;
                      setStatus(newStatus);
                      loadTableData(newStatus, supplier, date);
                    }}>
                      <option value="All">All</option>
                      {statusList.map(status => (
                          <option key={status.id} value={status.id}>{status.name}</option>
                      ))}
                  </CFormSelect>
                </CCol>
                <CCol lg={3}>
                  <CFormSelect label="Proveedor" value={supplier} onChange={(e) => {
                      e.preventDefault();
                      const newSupplier = e.target.value;
                      setSupplier(newSupplier);
                      loadTableData(status, newSupplier, date);
                    }}>   
                      <option value="All">All</option>
                      {supplierList.map(supplier => (
                          <option key={supplier.id} value={supplier.id}>{supplier.name}</option>
                      ))}
                  </CFormSelect>
                </CCol>
                <CCol lg={3}>
                  <CDatePicker 
                    defaultValue={dayjs().format('YYYY-MM')} 
                    label="Select Month"
                    locale="en-US"
                    selectionType="month"
                    placeholder="Select Month"
                    onDateChange = {(date) => {
                        loadTableData(status, supplier, date);
                        if (date) {
                          setDate(date);
                        } else {
                          setDate(dayjs().format('YYYY-MM'));
                        }
                    }}
                  />
                </CCol>
            </CRow>
            <CRow>
                <CCol lg={12}>
                    <CSmartTable
                        activePage={1}
                        cleaner
                        clickableRows
                        columns={columns}
                        columnFilter
                        //columnSorter
                        //footer
                        items={items}
                        itemsPerPageSelect
                        itemsPerPage={5}
                        pagination
                        onFilteredItemsChange={(items) => {
                            console.log('onFilteredItemsChange')
                            console.table(items)
                        }}
                        onSelectedItemsChange={(items) => {
                            console.log('onSelectedItemsChange')
                            console.table(items)
                        }}
                        scopedColumns={{
                            po_number: (item) => (
                              <td>{item.po_number}</td>
                            ),
                            invoice_date: (item) => (
                              <td>{item.invoice_date}</td>
                            ),
                            supplier: (item) => (
                              <td>{item.supplier}</td>
                            ),
                            origin: (item) => (
                              <td>{item.origin_id}</td>
                            ),
                            packing_type: (item) => (
                              <td>{item.packing_type_id}</td>
                            ),
                            quantity: (item) => (
                              <td>{item.quantity}</td>
                            ),
                            weight_lbs: (item) => (
                              <td>{item.weight_lbs}</td>
                            ),
                            validated_po: (item) => (
                              <td>{item.validated_po}</td>
                            ),
                            arrival_date: (item) => (
                              <td>{item.arrival_date}</td>
                            ),
                            truck_code: (item) => (
                              <td>{item.truck_code}</td>
                            ),
                            location: (item) => (
                              <td>{item.location}</td>
                            ),
                            status: (item) => (
                              <td>{item.status}</td>
                            ),
                            show_details: (item) => (
                              <td>
                                <CButton
                                  color="primary"
                                  variant="outline"
                                  shape="square"
                                  size="sm"
                                  onClick={() => {
                                    toggleDetails(item.id)
                                  }}
                                >
                                  {details.includes(item.id) ? 'Hide' : 'Show'}
                                </CButton>
                              </td>
                            ),
                            details: (item) => {
                              return (
                                <CCollapse visible={details.includes(item.id)}>
                                  <div className="p-3">
                                    <h4>{item.name}</h4>
                                    <p className="text-body-secondary">#PO validacio: {item.validated_po}</p>
                                    <p className="text-body-secondary">Fecha llegada: {item.arrival_date}</p>
                                    <CButton size="sm" color="info">
                                      Update
                                    </CButton>
                                    <CButton size="sm" color="danger" className="ms-1">
                                      Delete
                                    </CButton>
                                  </div>
                                </CCollapse>
                              )
                            },
                        }}
                        //selectable
                        sorterValue={{ column: 'status', state: 'asc' }}
                        tableFilter
                        tableProps={{
                            className: 'add-this-custom-class',
                            responsive: true,
                            striped: true,
                            hover: true,
                        }}
                        tableBodyProps={{
                            className: 'align-middle',
                        }}
                    />
                </CCol>
            </CRow>
        </CContainer>
    )
}

export default Trails