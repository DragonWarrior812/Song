import React, {useState, useMemo} from 'react';
import { CContainer, CTable, CTableHead, CTableBody, CTableHeaderCell, CTableRow, CTableDataCell, CButton } from '@coreui/react';
import { CIcon } from '@coreui/icons-react';
import { cilTrash, cilSave, cilX, cilFile } from '@coreui/icons';
const CategoryTable = ({categoryData}) => {
    return (
        <CContainer>
            <CTable>
                <CTableHead>
                    <CTableRow>
                        <CTableHeaderCell> Ariticulos</CTableHeaderCell>
                        <CTableHeaderCell> Categoria </CTableHeaderCell>
                        <CTableHeaderCell> Precio </CTableHeaderCell>
                        <CTableHeaderCell> Acciones </CTableHeaderCell>
                    </CTableRow>
                </CTableHead>
                <CTableBody>
                    {categoryData.map((item, itemIndex) => {
                        const rows = item.datas.length;
                        return item.datas.map((row, index) => (
                            <CTableRow key={`${itemIndex}-${index}`}>
                                {index === 0 && (
                                    <CTableDataCell rowSpan={rows} className="text-center" style={{backgroundColor: '#2F75B5', verticalAlign: 'middle'}}>
                                        {row.cla_name}
                                    </CTableDataCell>
                                )}
                                <CTableDataCell>{row.category}</CTableDataCell>
                                <CTableDataCell>${row.price > 0 ? row.price.toFixed(2) : ''}</CTableDataCell>
                                <CTableDataCell><CButton color="danger" variant="outline" type="button" size="dm"><CIcon icon={cilTrash} /> Delete</CButton></CTableDataCell>
                            </CTableRow>
                        ));
                    })}
                </CTableBody>
            </CTable>
        </CContainer>
    )
}

export default CategoryTable;