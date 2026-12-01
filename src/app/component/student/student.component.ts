import { Component } from '@angular/core';
import { StudentRepresentation } from '../services/api/module/student-representation';
import { StudentService } from '../services/api/student/student.service';
import { StatusService } from '../services/api/status/status.service';
import { FormBuilder } from '@angular/forms';
import swal from 'sweetalert';

@Component({
  selector: 'app-student',
  templateUrl: './student.component.html',
  styleUrls: ['./student.component.scss']
})
export class StudentComponent {

  studentObj:StudentRepresentation = {};
  students: Array<any> = [];
  allStatus:any;

  type:string;
  statusValue:any;
  isEditStudent:boolean=false;
  showForm = false;
  searchText = '';
  statusFilter = '';
  dtDynamicVerticalScrollExample:any;

  constructor(
    private studentService:StudentService,
    private statusService:StatusService,
    public fb:FormBuilder
  ){}

  ngOnInit(): void {
    this.isEditStudent == false;
    this.GetAllStatus();
    this.GetAllStudents();
}


SaveStudent():void{

    this.type = this.isEditStudent==false?'Add':'Update';
    if(this.type=='Add'){
      swal({
        title: "Are you sure?",
        text: "That you want to Add this details?",
        icon: "warning",
        dangerMode: true,
      })
      .then(willDelete => {
        if (willDelete) {
          this.studentService.createStudent(this.studentObj,this.type)
          .subscribe({
            next:(result):void=>{
              this.GetAllStudents();
              this.showForm = false;
              this.isEditStudent = false;
              this.studentObj = {};
            }
          });
          swal("Sucessfull!", "Student has been Adedd!", "success");
        }
       
      });
    }else{
      console.log(this.studentObj);
      
      this.studentService.createStudent(this.studentObj,this.type)
          .subscribe({
            next:(result):void=>{
              this.GetAllStudents();
              this.showForm = false;
              this.isEditStudent = false;
              this.studentObj = {};
            }
          });
      swal("Sucessfull!", "Student has been updated!", "success");

  
    }

    
}

GetStudentById(ID:any){
  this.studentService.GetStudentsById(ID).subscribe(allData=>{ 
  this.studentObj = allData.data.dataList[0];

  this.isEditStudent = true;
  this.showForm = true;
  this.statusValue=allData.data.dataList[0].status.name;
  this.studentObj.status = allData.data.dataList[0].status.id;
  
})
}

GetAllStudents(){
  this.studentService.GetAllStudents().subscribe(allData=>{
    this.students = allData.data.dataList; 
    this.studentObj.status = allData.data.dataList[0].status.id;
  })
}

DeleteById(ID:any){

    swal({
      title: "Are you sure",
      text: "That you want to Delete this Student?",
      icon: "warning",
      dangerMode: true,
    })
    .then(willDelete => {
      if (willDelete) {
        swal("Deleted!", "Order has been deleted!", "success");
        this.studentService.DeleteStudentById(ID).subscribe(allData=>{
          this.GetAllStudents();
        })
      }
    });

}

GetAllStatus(){
  this.statusService.GetAllStatus().subscribe(allData=>{
    this.allStatus = allData.data.dataList; 
    
  })
}

onChangeStatus(E:any){
  this.studentObj.status = E.target.value;
  
}

openCreate(): void {
  this.isEditStudent = false;
  this.studentObj = {};
  this.statusValue = undefined;
  this.showForm = true;
}

closeForm(): void {
  this.showForm = false;
}

clearFilters(): void {
  this.searchText = '';
  this.statusFilter = '';
}

}

