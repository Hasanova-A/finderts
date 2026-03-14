import { useState } from 'react'
import Swal from 'sweetalert2';
import { CiSearch } from "react-icons/ci";

const Search = ({sendKeyboard}: string) => {
    const [keyboard, setKeyboard] = useState<string>("")
    
    const forSubmited = (e: any) => {
        e.preventDefault();
        if (!keyboard) {
            Swal.fire({
                title: "Please, fill input!",
                theme: 'dark',
                icon: "warning"
            });
        }
        else{
            sendKeyboard(keyboard);
            setKeyboard("")
            
        }
        
    }
    return (
        <div>
            <div className="container d-flex align-items-center justify-content-center mt-5">
                <div className="col-7">
                    <form onSubmit={forSubmited} className="input-group mb-3">
                        <input value={keyboard}  onChange={e => setKeyboard(e.target.value)} type="text"  placeholder="Enter Username" />
                        <button  type="submit" id="button-addon2"><p><CiSearch /></p></button>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default Search