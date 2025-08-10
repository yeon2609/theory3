import ProfileImage1 from "../atom/ProfileImage1";
import SubTitle1 from "../atom/SubTitle1";

const PartnerInfo1 = ({number, src, name}) => {
  return ( 
    <>
    <SubTitle1 title={number}/>
    <ProfileImage1 src={src}/>
    <SubTitle1 title={name}/>
    </>    
   );
}
 
export default PartnerInfo1;