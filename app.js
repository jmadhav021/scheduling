const grid = document.getElementById("scheduleGrid")

let daySchedule = []

function generateSchedule(){

 let start = 8 * 60
 let end = 17 * 60

 for(let t=start; t <= end; t += 15){

   const hours = Math.floor(t / 60)
   const mins = t % 60

   const time =
     hours + ":" + mins.toString().padStart(2,'0')

   daySchedule.push({
     time,
     doctor:0,
     nmt:0,
     patient:0,
     scan:0
   })

 }

}


function renderGrid(){

 grid.innerHTML =
 `
 <tr>
 <th>Time</th>
 <th>Doctor</th>
 <th>NMT</th>
 <th>Patient</th>
 <th>Scan</th>
 </tr>
 `

 daySchedule.forEach((slot,i)=>{

   const row = document.createElement("tr")

   row.innerHTML =
   `
   <td>${slot.time}</td>

   <td class="cell ${slot.doctor?"doctor":""}"
   onclick="toggle(${i},'doctor')">${slot.doctor}</td>

   <td class="cell ${slot.nmt?"nmt":""}"
   onclick="toggle(${i},'nmt')">${slot.nmt}</td>

   <td class="cell ${slot.patient?"patient":""}"
   onclick="toggle(${i},'patient')">${slot.patient}</td>

   <td class="cell ${slot.scan?"scan":""}"
   onclick="toggle(${i},'scan')">${slot.scan}</td>
   `

   grid.appendChild(row)

 })

}


function toggle(i,type){

 daySchedule[i][type] =
   daySchedule[i][type] ? 0 : 1

 renderGrid()

}


function getPatientSchedule(){

 const inputs =
 document.querySelectorAll("#patientTemplate input")

 const types =
 ["doctor","nmt","gap","gap","scan","scan","doctor"]

 let patient=[]

  for (let i = 0; i < inputs.length; i++) {

   const minutes=parseInt(inputs[i].value)

   if(minutes%15 != 0){
    alert("Patient schedule durations can only be in multiples of 15 minutes. Please enter again")
    return [];
   }

   const slots=minutes/15

   for(let s=0; s<slots; s++){

     patient.push({
       doctor:types[i]=="doctor"?1:0,
       nmt:types[i]=="nmt"?1:0,
       scan:types[i]=="scan"?1:0,
       patient:1
     })

   }

 }

 return patient

}


function canFit(start,patient){

 for(let i=0;i<patient.length;i++){

   const d=daySchedule[start+i]
   const p=patient[i]

   if(!d) return false

   if(p.doctor && d.doctor) return false
   if(p.nmt && d.nmt) return false
   if(p.scan && d.scan) return false
   if(d.patient) return false

 }

 return true

}


function bookPatient(){

 const patient=getPatientSchedule()

 if(patient.length === 0){
    return;
 }

 for(let start=0; start<daySchedule.length; start++){

   if(canFit(start,patient)){

     for(let i=0;i<patient.length;i++){

       daySchedule[start+i].doctor |= patient[i].doctor

       daySchedule[start+i].nmt |= patient[i].nmt

       daySchedule[start+i].scan |= patient[i].scan

       daySchedule[start+i].patient = 1

     }

     renderGrid()
     return

   }

 }

 alert("No slot available")

}


function clearSchedule(){

 daySchedule.forEach(s=>{
   s.doctor = 0
   s.nmt = 0
   s.scan = 0
   s.patient = 0
 })

 renderGrid()

}

generateSchedule()
renderGrid()