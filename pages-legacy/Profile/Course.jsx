import React, {useContext, useEffect} from 'react';
import Dashboard from '../../src/components/dashboard';
import { useNavigate } from 'react-router-dom';
import { styled } from '@mui/material/styles';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell, { tableCellClasses } from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import { UserContext } from '../../src/UserContext';
import { useGetPanelQuery } from '../../src/redux/services/auth/Panel';
import Score from './Score';
import Button from '@mui/material/Button';
import Modal from '@mui/material/Modal';
import { useGetScoreQuery } from '../../src/redux/services/auth/Panel';





function Course() {
    const [open, setOpen] = React.useState(null); // Initialize with null
    const handleOpen = (studentId) => setOpen(studentId);
    const handleClose = () => setOpen(null);
    const navigate = useNavigate()
    const { user } = useContext(UserContext);
    const {data}= useGetPanelQuery(user?.user_id);
    const { data:score_user } = useGetScoreQuery(user?.user_id);

    useEffect(() => {
        if (!user) {
            navigate('/');
        }
    }, [user, navigate]);

    const StyledTableCell = styled(TableCell)(({ theme }) => ({
        [`&.${tableCellClasses.head}`]: {
            backgroundColor: theme.palette.common.black,
            color: theme.palette.common.white,
            fontFamily:'Yekan Bakh'

        },
        [`&.${tableCellClasses.body}`]: {
            fontSize: 14,
            fontFamily:'Yekan Bakh'
        },
        }));

        const StyledTableRow = styled(TableRow)(({ theme }) => ({
        '&:nth-of-type(odd)': {
            backgroundColor: theme.palette.action.hover,
        },
        // hide last border
        '&:last-child td, &:last-child th': {
            border: 0,
        },
        }));

        function createData(course_name, meeting_ed, teacher, cost, price_paid, remaining_cost, score, student_id, score_active, score_student) {
            return { course_name, meeting_ed, teacher, cost, price_paid, remaining_cost, score, student_id, score_active, score_student };
        }

        const scoresMap = {};

const rows = data?.Student?.map((student, index) => {
    const scores = score_user?.Scores?.filter((score) => score.student.id === student?.id).length;
    scoresMap[student.id] = scores;

    return createData(
        student?.term.course.course_name,
        student?.term.meeting_ed,
        student?.term.teacher?.user.name,
        student?.cost,
        student?.price_paid,
        student?.remaining_cost,
        'کارنامه',
        student?.id,
        student?.score_active,
        scores
    );
});

        if (!data) {
            return <div>Loading...</div>; // Or any loading indicator you prefer
        }
    

    return (
        <div>

            <div dir='rtl' className=" h-auto max-w-[90%] m-auto !font-Yekan-Bakh mb-20 pt-44 ">
                <div className=" mx-auto px-4">
                    <div className="flex flex-col md:flex-row gap-4  m-auto">
                        <div className="md:w-[20%] xs:w-full">
                            <Dashboard /> 
                        </div>
                        <div className='md:w-[78%]  '>
                            {/* <Dashboard /> */}
                            <TableContainer sx={{minWidth: 300}} component={Paper}>
                                <Table sx={{ minWidth: 200 }} aria-label="customized table">
                            <TableHead>
                                <TableRow>
                                    {/* <StyledTableCell></StyledTableCell> */}
                                    <StyledTableCell align="right">دوره</StyledTableCell>
                                    <StyledTableCell align="right">ترم</StyledTableCell>
                                    <StyledTableCell align="right">استاد</StyledTableCell>
                                    <StyledTableCell align="right">هرینه کل</StyledTableCell>
                                    <StyledTableCell align="right">پرداخت شده</StyledTableCell>
                                    <StyledTableCell align="right">باقی مانده</StyledTableCell>
                                    <StyledTableCell align="right"></StyledTableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {rows.map((row) => (
                                    <StyledTableRow key={row.course_name}>
                                    <StyledTableCell align="right">
                                        {row.course_name}
                                    </StyledTableCell>
                                
                                    <StyledTableCell align="right">{row.meeting_ed}</StyledTableCell>
                                    <StyledTableCell align="right">{row.teacher}</StyledTableCell>
                                    <StyledTableCell align="right">{row.cost}</StyledTableCell>
                                    <StyledTableCell align="right">{row.price_paid}</StyledTableCell>
                                    <StyledTableCell align="right">{row.remaining_cost}</StyledTableCell>
                                    <StyledTableCell align="right">
                                    <div>
                                        {rows.score_student}
                                        {rows.score_active}
                                        {/* {row.score_active && rows.score_student > 0  ? */}
                                        {row.score_active  ?
                                            ( <Button onClick={() => handleOpen(row.student_id)}><span className=' font-Yekan-Bakh'>کارنامه</span> </Button>)
                                            :(<span className=' text-center'>نامشخص</span>)
                                        }
                                        <Modal
                                        // open={open}
                                        open={open === row.student_id}

                                        onClose={handleClose}
                                        aria-labelledby="modal-modal-title"
                                        aria-describedby="modal-modal-description"
                                        >
                                            <Score student_id={row.student_id}/>

                                        </Modal>
                                    </div>

                                    </StyledTableCell>
                                    </StyledTableRow>
                                ))}
                            </TableBody>
                                </Table>
                            </ TableContainer>
                        </div>
                        
                    </div>

                    {/* <Score/> */}
                </div>
            </div>
        </div>
    );
}

export default Course;