
import queryString from 'query-string';
import Swal from 'sweetalert2';
import { useLoginUserMutation } from "../../redux/services/auth/loginAPI";



const useLoginToken = () => {
    const [loginUser] = useLoginUserMutation();
    const isValidIranianMobile = (mobileNumber) => {
        const pattern = /^(\+98|0)?9\d{9}$/;
        return pattern.test(mobileNumber);
    };

    const loginToken = async (mobile_number, password, userContext, navigate) => {
        const response_login = await loginUser(queryString.stringify({
            mobile_number: mobile_number,
            password: password,
        }))
        
        if (response_login.error) {
            localStorage.removeItem("user");
            const Toast = Swal.mixin({
                toast: true,
                position: 'top-end',
                showConfirmButton: false,
                timer: 3000,
                timerProgressBar: true,
                didOpen: (toast) => {
                    toast.addEventListener('mouseenter', Swal.stopTimer);
                    toast.addEventListener('mouseleave', Swal.resumeTimer);
                }
            });

            Toast.fire({
                icon: 'info',
                title: response_login.error.data.detail
            })

        }
        else if (response_login.data) {
            userContext.setCurrentUser(response_login);
            localStorage.setItem("loginCheck", true);
            const Toast = Swal.mixin({
                toast: true,
                position: 'top-end',
                showConfirmButton: false,
                timer: 3000,
                timerProgressBar: true,
                didOpen: (toast) => {
                    toast.addEventListener('mouseenter', Swal.stopTimer)
                    toast.addEventListener('mouseleave', Swal.resumeTimer)
                }
            });

            Toast.fire({
                icon: 'success',
                title: "ورود با موفقیت انجام شد"
            });

            const redirectUrl = localStorage.getItem('redirectUrl');
            if (redirectUrl) {
                navigate(`${redirectUrl}`, { state: { data: localStorage.getItem('room') } });
            } else {
                navigate('/');
            }
        }
    };

    return { loginToken, isValidIranianMobile };
};

export default useLoginToken;