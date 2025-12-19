import React, {useState, useMemo, useEffect} from 'react';
import { CContainer, CTable, CTableHead, CTableBody, CTableHeaderCell, CTableRow, CTableDataCell } from '@coreui/react';

const ProductTable = ({products, categories}) => {
    const totalMap = products.reduce((acc, dateGroup) => {
        dateGroup.datas.forEach((data) => {
            acc[data.categoryId] = (acc[data.categoryId] || 0) + (data.quantity || 0);
        });
        return acc;
    }, {});
    
    const grandTotal = Object.values(totalMap).reduce((sum, val) => sum + val, 0);

    return (
        <CContainer>
            <CTable>
                <CTableHead>
                    <CTableRow>
                        <CTableHeaderCell style={{backgroundColor: '#2F75B5', color: 'white', textAlign: 'center'}}>Date</CTableHeaderCell>
                        {
                            categories.map((category) => (
                                <CTableHeaderCell key={category.id}>{category.name}</CTableHeaderCell>
                            ))
                        }
                        <CTableHeaderCell style={{backgroundColor: '#2F75B5', color: 'white'}}>Total</CTableHeaderCell>
                    </CTableRow>
                </CTableHead>
                <CTableBody>
                    {products.map((dateGroup, groupIndex) => {
                        // Create a map for quick lookup of quantities by categoryId
                        const dataMap = dateGroup.datas.reduce((acc, data) => {
                            if(acc[data.categoryId]) {
                                acc[data.categoryId] += data.quantity;
                            } else {
                                acc[data.categoryId] = data.quantity;
                            }
                            return acc;
                        }, {});
                        // Calculate total
                        const total = dateGroup.datas.reduce((sum, data) => sum + data.quantity, 0);
                        
                        return (
                            <CTableRow key={groupIndex}>
                                <CTableDataCell>{dateGroup.date}</CTableDataCell>
                                {categories.map((category) => {
                                    const quantity = dataMap[category.id] || 0;
                                    if(quantity > 0) {
                                        return (
                                            <CTableDataCell key={category.id} style={{textAlign: 'center'}}>
                                                {quantity}
                                            </CTableDataCell>
                                        );
                                    } else {
                                        return <CTableDataCell key={category.id} style={{textAlign: 'center'}}></CTableDataCell>;
                                    }
                                })}
                                <CTableDataCell>{total}</CTableDataCell>
                            </CTableRow>
                        );
                    })}
                    <CTableRow>
                        <CTableDataCell style={{fontWeight: 'bold'}}></CTableDataCell>
                        {categories.map((category) => {
                            const categoryTotal = totalMap[category.id] || 0;
                            return (
                                <CTableDataCell key={category.id} style={{textAlign: 'center', fontWeight: 'bold'}}>
                                    {categoryTotal}
                                </CTableDataCell>
                            );
                        })}
                        <CTableDataCell style={{fontWeight: 'bold'}}>{grandTotal}</CTableDataCell>
                    </CTableRow>
                </CTableBody>
            </CTable>
        </CContainer>
    )
}
export default ProductTable;