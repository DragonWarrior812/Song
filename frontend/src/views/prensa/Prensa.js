import React, { useState, useEffect } from 'react'
import { use } from 'react';
import { CContainer, CRow, CCol, CCard, CCardBody, CCardHeader } from '@coreui/react';
import { CForm, CFormInput, CFormSelect, CButton } from '@coreui/react';
import dayjs from 'dayjs';
import isoWeek from 'dayjs/plugin/isoWeek';
import { CDatePicker } from '@coreui/react-pro'
import '@coreui/coreui-pro/dist/css/coreui.min.css';
import { trailsAPI } from '../../api/trails';
import { toast } from 'react-hot-toast';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
//dayjs.extend(customParseFormat);
dayjs.extend(isoWeek);

const Prensa = () => {
    return (
        <CContainer>
            <h1>Prensa</h1>     
        </CContainer>
    )
}

export default Prensa