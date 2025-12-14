import React, {useState, useMemo, useEffect} from 'react';
import { CContainer, CTable, CTableHead, CTableBody, CTableHeaderCell, CTableRow, CTableDataCell } from '@coreui/react';

const ProductTable = () => {
    const tableData = [
        {
          date: '2025-08-21',
          datas: [
            { employee: 'Angie', productId: 'MIXTA 1', quantity: 4 },
            { employee: 'Belen', productId: 'MIXTA 2', quantity: 3 },
            { employee: 'Maria', productId: 'MIXTA 3', quantity: 3 },
            { employee: 'Coco', productId: 'MIXTA 4', quantity: 5 },
            { employee: 'Maria', productId: 'MARCA', quantity: 1 },
          ]
        }
      ];
    const [sampleData, setSampleData] = useState(tableData);
    
    return (
        <CContainer>
            <CTable>
                <CTableHead>
                    <CTableRow>
                        <CTableHeaderCell> Date    </CTableHeaderCell>
                        <CTableHeaderCell> Product </CTableHeaderCell>
                        {
                            Array.from({length: 6}).map((_, index) => (
                                <CTableHeaderCell key={index}> DOBLADORA </CTableHeaderCell>
                            ))
                        }
                    </CTableRow>
                </CTableHead>
                <CTableBody>
                    {sampleData.map((dateGroup, groupIndex) => 
                        dateGroup.datas.map((data, dataIndex) => (
                            <CTableRow key={`${groupIndex}-${dataIndex}`}>
                                {dataIndex === 0 && (
                                    <CTableDataCell rowSpan={dateGroup.datas.length} className="text-center" style={{backgroundColor: '#2F75B5', color: 'white', verticalAlign: 'middle'}}>
                                        {dateGroup.date}
                                    </CTableDataCell>
                                )}
                                <CTableDataCell>{data.productId}</CTableDataCell>
                                {Array.from({length: 6}).map((_, index) => (
                                    <CTableDataCell key={index}>
                                        {index < data.quantity ? data.employee : ''}
                                    </CTableDataCell>
                                ))}
                            </CTableRow>
                        ))
                    )}
                </CTableBody>
            </CTable>
        </CContainer>
    )
}

export default ProductTable;