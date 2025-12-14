import React, { useState, useMemo } from 'react';
import './PayrollTable.css';
import Pagination from './Pagination';

const sampleData = [
  {
    fecha: '8/8/2025',
    entries: [
      {
        claveadora: 'Jose',
        cantidad: 2,
        articulosPulidos: 'Pacas',
        cuantosArticulos: 'PACA TODO',
        pagoPorPaca: 39.00,
        pagoTotalPacas: 78.00
      },
      {
        claveadora: 'alicia',
        cantidad: 1,
        articulosPulidos: 'Pacas',
        cuantosArticulos: 'PACA TODO',
        pagoPorPaca: 39.00,
        pagoTotalPacas: 39.00
      }
    ],
    pagoTotal: 117.00
  },
  {
    fecha: '8/9/2025',
    entries: [],
    pagoTotal: 0
  },
  {
    fecha: '8/10/2025',
    entries: [
      {
        claveadora: 'alicia',
        cantidad: 2,
        articulosPulidos: 'Pacas',
        cuantosArticulos: 'PACA TODO',
        pagoPorPaca: 39.00,
        pagoTotalPacas: 78.00
      },
      {
        claveadora: 'Jose',
        cantidad: 2,
        articulosPulidos: 'Pacas',
        cuantosArticulos: 'PACA TODO',
        pagoPorPaca: 39.00,
        pagoTotalPacas: 78.00
      }
    ],
    pagoTotal: 156.00
  },
  {
    fecha: '8/11/2025',
    entries: [
      {
        claveadora: 'Jose',
        cantidad: 1,
        articulosPulidos: 'Pacas',
        cuantosArticulos: 'PACA TODO',
        pagoPorPaca: 39.00,
        pagoTotalPacas: 39.00
      },
      {
        claveadora: 'alicia',
        cantidad: 1,
        articulosPulidos: 'Pacas',
        cuantosArticulos: 'PACA TODO',
        pagoPorPaca: 39.00,
        pagoTotalPacas: 39.00
      }
    ],
    pagoTotal: 78.00
  },
  {
    fecha: '8/12/2025',
    entries: [],
    extraActivities: [
      {
        actividad: 'DOBLAR BEBE',
        cantidad: 4,
        pagoPorUnidad: 6.00,
        pagoTotal: 24.00
      },
      {
        actividad: 'PULIR BOTE DE BEBE',
        cantidad: 3,
        pagoPorUnidad: 9.00,
        pagoTotal: 27.00
      }
    ],
    pagoTotal: 51.00
  },
  {
    fecha: '8/13/2025',
    entries: [
      {
        claveadora: 'Jose',
        cantidad: 3,
        articulosPulidos: 'Pacas',
        cuantosArticulos: 'PACA TODO',
        pagoPorPaca: 39.00,
        pagoTotalPacas: 117.00
      }
    ],
    pagoTotal: 117.00
  },
  {
    fecha: '8/14/2025',
    entries: [
      {
        claveadora: 'alicia',
        cantidad: 2,
        articulosPulidos: 'Pacas',
        cuantosArticulos: 'PACA TODO',
        pagoPorPaca: 39.00,
        pagoTotalPacas: 78.00
      }
    ],
    pagoTotal: 78.00
  },
  {
    fecha: '8/15/2025',
    entries: [
      {
        claveadora: 'Jose',
        cantidad: 1,
        articulosPulidos: 'Pacas',
        cuantosArticulos: 'PACA TODO',
        pagoPorPaca: 39.00,
        pagoTotalPacas: 39.00
      },
      {
        claveadora: 'alicia',
        cantidad: 1,
        articulosPulidos: 'Pacas',
        cuantosArticulos: 'PACA TODO',
        pagoPorPaca: 39.00,
        pagoTotalPacas: 39.00
      }
    ],
    pagoTotal: 78.00
  }
];

const PayrollTable = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);

  // Calculate paginated data
  const { paginatedData, totalPages } = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const paginated = sampleData.slice(startIndex, endIndex);
    const total = Math.ceil(sampleData.length / itemsPerPage);
    
    return {
      paginatedData: paginated,
      totalPages: total
    };
  }, [currentPage, itemsPerPage]);

  // Calculate totals for the current page
  const { totalCostalesEchos, totalCajasEchas, totalPacasEchos, pago, deducciones, pagoTotalFinal } = useMemo(() => {
    let totalPacas = 0;
    let totalPago = 0;
    
    paginatedData.forEach(dateSection => {
      dateSection.entries.forEach(entry => {
        totalPacas += entry.cantidad;
        totalPago += entry.pagoTotalPacas;
      });
      
      dateSection.extraActivities?.forEach(activity => {
        totalPago += activity.pagoTotal;
      });
    });

    return {
      totalCostalesEchos: 0,
      totalCajasEchas: 0,
      totalPacasEchos: totalPacas,
      pago: totalPago,
      deducciones: 0,
      pagoTotalFinal: totalPago
    };
  }, [paginatedData]);

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const handleItemsPerPageChange = (items) => {
    setItemsPerPage(items);
    setCurrentPage(1); // Reset to first page when changing items per page
  };

  return (
    <div className="payroll-container">
      <div className="table-wrapper">
        <table className="payroll-table">
          <thead>
            <tr className="header-row">
              <th className="header-cell">FECHA</th>
              <th className="header-cell">CLASEADORAS</th>
              <th className="header-cell">CANTIDAD</th>
              <th className="header-cell">ARTICULOS PULIDOS</th>
              <th className="header-cell">CUANTOS ARTICULOS PULIDOS</th>
              <th className="header-cell">PAGO POR PACA</th>
              <th className="header-cell">PAGO TOTAL DE PACAS</th>
              <th className="header-cell" colSpan={2}>ACTIVIDADES EXTRAS</th>
              <th className="header-cell">Page extra</th>
              <th className="header-cell pago-total-header">PAGO TOTAL</th>
            </tr>
            <tr className="header-row subheader">
              <th></th>
              <th></th>
              <th></th>
              <th></th>
              <th></th>
              <th></th>
              <th></th>
              <th className="header-cell">ACTIVIDADES</th>
              <th className="header-cell">Cantidad</th>
              <th></th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {paginatedData.map((dateSection, dateIdx) => {
              const totalRows = Math.max(
                dateSection.entries.length,
                dateSection.extraActivities?.length || 0,
                1
              );

              return (
                <React.Fragment key={dateIdx}>
                  {Array.from({ length: totalRows }).map((_, rowIdx) => {
                    const entry = dateSection.entries[rowIdx];
                    const extraActivity = dateSection.extraActivities?.[rowIdx];

                    return (
                      <tr key={rowIdx} className="data-row">
                        {rowIdx === 0 && (
                          <td className="date-cell" rowSpan={totalRows}>
                            {dateSection.fecha}
                          </td>
                        )}
                        <td className="worker-cell">{entry?.claveadora || ''}</td>
                        <td className="center-cell">{entry?.cantidad || ''}</td>
                        <td className="center-cell">{entry?.articulosPulidos || ''}</td>
                        <td className="center-cell">{entry?.cuantosArticulos || ''}</td>
                        <td className="currency-cell">
                          {entry ? `$ ${entry.pagoPorPaca.toFixed(2)}` : ''}
                        </td>
                        <td className="currency-cell">
                          {entry ? `$ ${entry.pagoTotalPacas.toFixed(2)}` : ''}
                        </td>
                        <td className="activity-cell">{extraActivity?.actividad || ''}</td>
                        <td className="center-cell">{extraActivity?.cantidad || ''}</td>
                        <td className="currency-cell">
                          {extraActivity ? `$ ${extraActivity.pagoTotal.toFixed(2)}` : ''}
                        </td>
                        {rowIdx === 0 && (
                          <td className="total-cell" rowSpan={totalRows}>
                            $ {dateSection.pagoTotal.toFixed(2)}
                          </td>
                        )}
                      </tr>
                    );
                  })}
                </React.Fragment>
              );
            })}
          </tbody>
          <tfoot>
            <tr className="summary-row">
              <td className="summary-label">PAGO</td>
              <td className="summary-label">PLAN DE AHORRO</td>
              <td className="summary-label">COMIDA</td>
              <td className="summary-label">PRESTAMO</td>
              <td colSpan={2}></td>
              <td className="summary-label">PAGO ADICIONAL</td>
              <td className="summary-label">TOTAL DE COSTALES ECHAS</td>
              <td className="summary-label">TOTAL DE CAJAS ECHAS</td>
              <td className="summary-label">TOTAL DE PACAS ECHOS</td>
              <td></td>
            </tr>
            <tr className="summary-values-row">
              <td className="summary-label">EMPLEADO</td>
              <td className="summary-value">$ -</td>
              <td></td>
              <td className="summary-value">$ -</td>
              <td colSpan={2}></td>
              <td></td>
              <td className="summary-total">{totalCostalesEchos}</td>
              <td className="summary-total">{totalCajasEchas}</td>
              <td className="summary-total">{totalPacasEchos}</td>
              <td className="pago-cell" rowSpan={2}>
                PAGO<br />$ {pago.toFixed(2)}
              </td>
            </tr>
            <tr className="summary-values-row">
              <td className="summary-label">COMPANIA</td>
              <td className="summary-value">$ -</td>
              <td></td>
              <td className="summary-value">$ -</td>
              <td colSpan={6}></td>
            </tr>
            <tr className="final-row">
              <td colSpan={10}></td>
              <td className="deducciones-cell">
                DEDUCCIONES<br />$ {deducciones.toFixed(2)}
              </td>
            </tr>
            <tr className="final-row">
              <td colSpan={10}></td>
              <td className="pago-total-final">
                PAGO TOTAL<br />$ {pagoTotalFinal.toFixed(2)}
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
      
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        totalItems={sampleData.length}
        itemsPerPage={itemsPerPage}
        onPageChange={handlePageChange}
        onItemsPerPageChange={handleItemsPerPageChange}
      />
    </div>
  );
};

export default PayrollTable;

