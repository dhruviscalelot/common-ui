import React, { useMemo, useState } from 'react'
import { AllCommunityModule, themeQuartz, NumberFilterModule, ModuleRegistry } from 'ag-grid-community';
import { AgGridProvider, AgGridReact } from 'ag-grid-react';

const AgGridTable = () => {

    ModuleRegistry.registerModules([
        NumberFilterModule,
    ]);

    const [rowData, setRowData] = useState([
        { make: "Tesla", price: 45000, electric: true },
        { make: "Ford", price: 60000, electric: true },
        { make: "Innova", price: 30000, electric: true },
    ]);

    const [colDefs, setColDefs] = useState([
        { field: "make" },
        { field: "price" },
        { field: "electric" }
    ]);

    const modules = [AllCommunityModule];

    console.log("data----------------", rowData);

    const myTheme = themeQuartz.withParams({
        backgroundColor: '#a09a9aff',
        foregroundColor: '#1a1a1a',
        headerBackgroundColor: '#a08b6bff',
        spacing: 10,
        fontSize: 12,
        headerFontSize: 14,
    });

    //filter icon code start
    const defaultColDef = useMemo(() => ({
        flex: 1,
        minWidth: 100,
        filter: true,
    }), [],);
    //filter icon code end

    return (
        <>
            <AgGridProvider modules={modules}>
                <br />
                <div style={{ height: 500 }}>
                    <AgGridReact
                        theme={myTheme}
                        rowData={rowData} columnDefs={colDefs}
                        defaultColDef={defaultColDef}>   filter icon
                    </AgGridReact>
                </div>
            </AgGridProvider>
        </>
    )
}

export default AgGridTable