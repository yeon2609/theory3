import Caption1 from "../atom/Caption1";

const Request1 = ({time, requester}) => {
  return ( 
    <>
      <Caption1 color={'gray'} contents={'Requested at:'}/>
      <Caption1 color={'black'} contents={time}/>
      <Caption1 color={'gray'} contents={'by'}/>
      <Caption1 color={'black'} contents={requester}/>
    </>
   );
}
 
export default Request1;