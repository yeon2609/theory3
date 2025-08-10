import PartnerInfo1 from "../molecules/PartnerInfo1";
import TypeButtons1 from "../molecules/TypeButtons1";
import Request1 from "../molecules/Request1";
import Tangle1 from "../molecules/Tangle1";

const Partner1 = ({number, src, name, time, requester}) => {
  return ( 
    <div style={{display:'flex', alignItems:'center', gap:'20px', border:'1px solid gray'}}>
    <PartnerInfo1 number={number} src={src} name={name}/>
    <TypeButtons1 />
    <Request1 time={time} requester={requester}/>
    <Tangle1 />
    </div>
   );
}
 
export default Partner1;