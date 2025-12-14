import React from 'react';
function Table(){
    return(
        <table border="1" >
                <tr>
                    <th> NAME</th>
                    <th>CLASS</th>
                    <th>SECTION</th>
                </tr>
                <tr>
                    <td>Avyansh</td>
                    <td>10</td>
                    <td>A</td>
                </tr>
                <tr colspan="3">
                    <td>Abhishek</td>  
                    <td>10</td>
                    <td>B</td>
                </tr>
                <tr>

                    <td>abhi</td>
                    <td>10</td>
                    <td>B</td>
                </tr>
               
        </table>
    );
}
export default Table;