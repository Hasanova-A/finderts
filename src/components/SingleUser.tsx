import Aos from "aos";
import { useEffect } from "react"
import 'aos/dist/aos.css';

type propType = {
    name: string,
    image: string,
    profileUrl: string,
    node_id: number
}
const SingleUser = ({image,name,profileUrl, node_id}: propType) => {

    useEffect(()=>{
        Aos.init();
    }, [])
    return (
        <div className="col-12 col-sm-6 col-md-3" data-aos="flip-left">
            <div className="card">
                <img src={image} className="card-img-top" alt="..." />
                <div className="card-body">
                    <h5 className="card-title">{name}</h5>
                    <p className="card-text">{node_id}</p>
                    <a target="_blank" href={profileUrl} className="btn btn-dark">Go Link</a>
                </div>
            </div>
        </div>
    )
}

export default SingleUser