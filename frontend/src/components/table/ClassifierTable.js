import React, {useState, useMemo} from 'react';
import { CContainer, CTable, CTableHead, CTableBody, CTableHeaderCell, CTableRow, CTableDataCell } from '@coreui/react';
import Pagination from './Pagination';

const ClassifierTable = ({classifierData}) => {
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(7);

    const {paginatedData, totalPages} = useMemo(() => {
        const startIndex = (currentPage - 1) * itemsPerPage;
        const endIndex = startIndex + itemsPerPage;
        const paginated = classifierData.slice(startIndex, endIndex);
        const total = Math.ceil(classifierData.length / itemsPerPage);
        
        return {
            paginatedData: paginated,
            totalPages: total
        }
    }, [currentPage, itemsPerPage, classifierData]);
    
    const handlePageChange = (page) => {
        setCurrentPage(page);
    };
    const handleItemsPerPageChange = (items) => {
        setItemsPerPage(items);
        setCurrentPage(1); // Reset to first page when changing items per page
    };

     // Early return AFTER hooks
     if (!classifierData || classifierData.length === 0) {
        return (
            <CContainer>
                <CTable>
                    <CTableHead>
                        <CTableRow>
                            <CTableHeaderCell> Date      </CTableHeaderCell>
                            <CTableHeaderCell> Employee  </CTableHeaderCell>
                            <CTableHeaderCell> Process   </CTableHeaderCell>
                            <CTableHeaderCell> Category  </CTableHeaderCell>
                            <CTableHeaderCell> Quantity  </CTableHeaderCell>
                            <CTableHeaderCell> Price  </CTableHeaderCell>
                            <CTableHeaderCell> Total Price  </CTableHeaderCell>
                            <CTableHeaderCell> Total </CTableHeaderCell>
                        </CTableRow>
                    </CTableHead>
                    <CTableBody>
                        <CTableRow>
                            <CTableDataCell colSpan={8} className="text-center">No data found</CTableDataCell>
                        </CTableRow>
                    </CTableBody>
                </CTable>
            </CContainer>
        );
    }

    return (
        <CContainer>
            <CTable>
                <CTableHead>
                    <CTableRow>
                        <CTableHeaderCell> Date </CTableHeaderCell>
                        <CTableHeaderCell> Employee </CTableHeaderCell>
                        <CTableHeaderCell> Process </CTableHeaderCell>
                        <CTableHeaderCell> Category </CTableHeaderCell>
                        <CTableHeaderCell> Quantity </CTableHeaderCell>
                        <CTableHeaderCell> Price </CTableHeaderCell>
                        <CTableHeaderCell> Total Price  </CTableHeaderCell>
                        <CTableHeaderCell> Total </CTableHeaderCell>
                    </CTableRow>
                </CTableHead>
                <CTableBody>
                    {paginatedData.map((item, itemIndex) => {
                        const rows = item.datas.length;
                        // Calculate total for this date group
                        const dateTotal = item.datas.reduce((sum, row) => sum + (row.price * row.count), 0);
                        
                        return item.datas.map((row, rowIndex) => (
                            <CTableRow key={`${itemIndex}-${rowIndex}`}>
                                {rowIndex === 0 && (
                                    <CTableDataCell rowSpan={rows} className="text-center" style={{backgroundColor: '#2F75B5', verticalAlign: 'middle'}}>
                                        {item.date}
                                    </CTableDataCell>
                                )}
                                <CTableDataCell>{row.employee}</CTableDataCell>
                                <CTableDataCell>{row.process}</CTableDataCell>
                                <CTableDataCell>{row.category}</CTableDataCell>
                                <CTableDataCell>{row.count}</CTableDataCell>
                                <CTableDataCell>${row.price.toFixed(2)}</CTableDataCell>
                                <CTableDataCell>${(row.price * row.count).toFixed(2)}</CTableDataCell>
                                {rowIndex === 0 && (
                                    <CTableDataCell rowSpan={rows} className="text-center" style={{backgroundColor: '#2F75B5', color: 'white', verticalAlign: 'middle'}}>
                                        ${dateTotal.toFixed(2)}
                                    </CTableDataCell>
                                )}
                            </CTableRow>
                        ));
                    })}
                </CTableBody>
            </CTable>
            <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                totalItems={classifierData.length}
                itemsPerPage={itemsPerPage}
                onPageChange={handlePageChange}
                onItemsPerPageChange={handleItemsPerPageChange}
            />
        </CContainer>
    )
}

export default ClassifierTable;