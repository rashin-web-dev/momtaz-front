import React, {useContext, useEffect} from 'react';
import { UserContext } from '../../src/UserContext';
import { useGetScoreQuery } from '../../src/redux/services/auth/Panel';
import { useNavigate } from "react-router-dom";
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';

function Score({student_id}) {
    const navigate = useNavigate();
    const { user } = useContext(UserContext);
    const { data } = useGetScoreQuery(user?.user_id);
    const scores = data?.Scores?.filter((score)=>score.student.id === student_id)



    useEffect(() => {
        if (!user) {
            navigate("/");
        }
    });
    // const noScore = (()=>{
    //     Swal.fire({
    //         icon: 'info',
    //         // title: 'Yes...',
    //         text: 'نمرات شما هنوز ثبت نشده است '
    //         // footer: '<a href="">Why do I have this issue?</a>'
    //     })
    // })
    return (
        <>
        {scores ?
        (<div className='max-w-[95%] lg:max-w-[30%] m-auto font-Yekan-Bakh mb-20 pt-44 !text-center'>
        {scores && scores[0]
        ?(
            <TableContainer  component={Paper}>
                <Table sx={{ minWidth: 350 }} size="small" aria-label="a dense table">
                    <TableHead>
                        <TableRow className=' bg-gold'>
                            <TableCell>.NO</TableCell>
                            <TableCell align="center">ACTIVITIES</TableCell>
                            <TableCell align="center">POINTS</TableCell>
                            <TableCell align="center">SCORE</TableCell>
                            {/* <TableCell align="center">Protein&nbsp;(g)</TableCell> */}
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {/* {rows.map((row) => ( */}
                        <TableRow
                            key='1'
                            sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                        >
                            <TableCell   className=' bg-gold'  component="th" scope="row">
                            1
                            </TableCell>
                            <TableCell align="center">Speaking</TableCell>
                            <TableCell align="center">12</TableCell>
                            {/* <TableCell align="center"></TableCell> */}
                            <TableCell align="center">{scores && scores[0]?.speaking}</TableCell>
                        </TableRow>
                        <TableRow
                            key='2'
                            sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                        >
                            <TableCell className=' bg-gold' component="th" scope="row">
                            2
                            </TableCell>
                            <TableCell align="center">Listening</TableCell>
                            <TableCell align="center">6</TableCell>
                            <TableCell align="center">{scores && scores[0]?.listening}</TableCell>
                        </TableRow>
                        <TableRow
                            key='3'
                            sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                        >
                            <TableCell className=' bg-gold' component="th" scope="row">
                            3
                            </TableCell>
                            <TableCell align="center">Reading</TableCell>
                            <TableCell align="center">6</TableCell>
                            <TableCell align="center">{scores && scores[0]?.reading}</TableCell>

                        </TableRow>
                        <TableRow
                            key='4'
                            sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                        >
                            <TableCell className=' bg-gold' component="th" scope="row">
                            4
                            </TableCell>
                            <TableCell align="center">Video</TableCell>
                            <TableCell align="center">4</TableCell>
                            <TableCell align="center">{scores && scores[0]?.video}</TableCell>
                        </TableRow>
                        <TableRow
                            key='5'
                            sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                        >
                            <TableCell className=' bg-gold' component="th" scope="row">
                            5
                            </TableCell>
                            <TableCell align="center">Homework</TableCell>
                            <TableCell align="center">6</TableCell>
                            <TableCell align="center">{scores && scores[0]?.workbook}</TableCell>

                        </TableRow>
                        <TableRow
                            key='6'
                            sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                        >
                            <TableCell className=' bg-gold' component="th" scope="row">
                            6
                            </TableCell>
                            <TableCell align="center">Presence</TableCell>
                            <TableCell align="center">6</TableCell>
                            <TableCell align="center">{scores && scores[0]?.presence}</TableCell>
                        </TableRow>
                        <TableRow
                            key='7'
                            sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                        >
                            {/* <TableCell component="th" scope="row" rowSpan={2}>
                            <div className=' flex justify-between '>
                                <span className=' bg-gold'>7</span>
                                <span className=' text-right mr-[1rem]'>Final Exam</span>
                            </div>
                            
                            </TableCell> */}
                            <TableCell className=' bg-gold' component="th" scope="row" rowSpan={2}>
                            7
                            </TableCell>
                            <TableCell align="center">Writing(final)</TableCell>
                            <TableCell align="center">40</TableCell>
                            <TableCell align="center">{scores && scores[0]?.writing_exam}</TableCell>

                        </TableRow>
                        <TableRow
                            key='8'
                            sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                        >
                            {/* <TableCell component="th" scope="row">
                            8
                            </TableCell> */}
                            <TableCell align="center">Speaking(final)</TableCell>
                            <TableCell align="center">20</TableCell>
                            <TableCell align="center">{scores && scores[0]?.speaking_exam}</TableCell>

                        </TableRow>

                        <TableRow
                        key='9'
                        sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                            <TableCell className=' bg-gold' colSpan={2} component="th" scope="row" align="center" >
                                TOTAL SCORE
                            </TableCell>
                            <TableCell align="center" className=' bg-gold'>100</TableCell>
                            <TableCell align="center">{scores && scores[0]?.finall_score}</TableCell>
                        </TableRow>
                        <TableRow>
                            <TableCell className=' bg-gold' colSpan={2} align="center"  scope="row">
                                RESULT
                            </TableCell>
                            <TableCell align="center" className='bg-danger-600'  >
                            <div className="table-data red flex justify-center items-center ">
                                <div className="check_input bg-white mr-2">
                                    <div className="score_check ">
                                        {scores && scores[0]?.acceptance === false ? (
                                            <svg xmlns="http://www.w3.org/2000/svg" height="1.5em" viewBox="0 0 384 512">
                                                <path d="M342.6 150.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192 210.7 86.6 105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L146.7 256 41.4 361.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192 301.3 297.4 406.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.3 256 342.6 150.6z"/>
                                            </svg>
                                        ) : null}
                                    </div>
                                </div>
                                <span>FAIL</span>
                            </div>
                            </TableCell>
                            <TableCell className='bg-success-600' align="center">
                            <div className=" green flex justify-center items-center ">
                                <div className="check_input bg-white mr-2">
                                    <div className="score_check ">
                                        {scores && scores[0]?.acceptance? (
                                            <svg xmlns="http://www.w3.org/2000/svg" height="1.5em" viewBox="0 0 448 512">
                                                <path d="M438.6 105.4c12.5 12.5 12.5 32.8 0 45.3l-256 256c-12.5 12.5-32.8 12.5-45.3 0l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0L160 338.7 393.4 105.4c12.5-12.5 32.8-12.5 45.3 0z"/>
                                            </svg>
                                        ) : null}
                                    </div>
                                </div>
                                <span>PASS</span>
                            </div>
                            </TableCell>
                        </TableRow>
                        
                    </TableBody>
                </Table>
        </TableContainer>
        ):
        (
            <TableContainer  component={Paper}>
                <Table className=' bg-gold h-5' sx={{ minWidth: 350 }} size="small" aria-label="a dense table">
                    {/* {noScore()} */}
                    <h2 className=' font-Yekan-Bakh'>
                    نمرات این ترم شما هنوز ثبت نشده است
                    </h2>
                    
                </Table>
            </TableContainer>
        )
        
        }
        
        </div>)
        :(
            <h3>نامشخص</h3>
        )}
        
        
    </>
    );
}

export default Score;