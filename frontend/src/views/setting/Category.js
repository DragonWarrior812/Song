import React from 'react'
import { categoryAPI } from '../../api/category';
import { useState, useEffect } from 'react';
import { CContainer, CRow, CCol, CCard, CCardBody, CCardHeader } from '@coreui/react';
import CategoryTable from 'src/components/table/CategoryTable';

const Category = () => {
    const [tableData, setTableData] = useState([]);
    
    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        const categories = await categoryAPI.getCategories();
        const newTableData = [];
        console.log('categories---------------', categories);
        categories.forEach(category => {
            const existingItem = newTableData.find(item => item.cla_id === category.cla_id);
            
            if (existingItem) {
                existingItem.datas.push({
                    cla_name: category.cla_name,
                    category: category.name,
                    price: category.price
                });
            } else {
                newTableData.push({
                    cla_id: category.cla_id,
                    datas: [
                        {
                            cla_name: category.cla_name,
                            category: category.name,
                            price: category.price
                        }
                    ]
                });
            }
        });
        setTableData(newTableData);
    }

    return (
        <CContainer>
            <CRow>
                <CCol lg={12}>
                    <CategoryTable categoryData={tableData} />
                </CCol>
            </CRow>
        </CContainer>
    )
}

export default Category