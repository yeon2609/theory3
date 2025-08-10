import Partner1 from "./organism/Partner1"

function App() {
  return (
    <>
      <Partner1 number={'#109'} src={''} name={'나는'} time={'11:12:00'} requester={'company'}/>
      <Partner1 number={'#110'} src={''} name={'누구'} time={'11:13:00'} requester={'home'}/>
      <Partner1 number={'#111'} src={''} name={'여기'} time={'12:12:00'} requester={'school'}/>
      <Partner1 number={'#112'} src={''} name={'어디'} time={'12:14:00'} requester={'academy'}/>
    </>
  )
}

export default App
