import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { RouterModule } from '@angular/router';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { StudentComponent } from './component/student/student.component';
import { CourseComponent } from './component/course/course.component';
import { TeacherComponent } from './component/teacher/teacher.component';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { DashboardComponent } from './component/dashboard/dashboard.component';
import { ClassComponent } from './component/class/class.component';
import { ForbiddenComponent } from './component/forbidden/forbidden.component';
import { AuthGuard } from './component/auth/auth.guard';
import { AuthInterceptor } from './component/auth/auth.interceptor';
import { InstituteLoginComponent } from './component/institute-login/institute-login.component';
import { PrivilegeComponent } from './component/privilege/privilege.component';
import { MedicalHistoryComponent } from './component/medicalhistory/medicalhistory.component';
import { PatientComponent } from './component/patient/patient.component';
import { NgSelectModule } from '@ng-select/ng-select';
import { SpecializationComponent } from './component/specialization/specialization.component';
import { DoctorComponent } from './component/doctor/doctor.component';
import { ScheduleComponent } from './component/schedule/schedule.component';
import { AppointmentComponent } from './component/appointment/appointment.component';
import { PrescriptionComponent } from './component/prescription/prescription.component';
import { NotificationComponent } from './component/notification/notification.component';
import { MedicationComponent } from './component/medication/medication.component';
import { PaymentComponent } from './component/payment/payment.component';
import { InvoiceComponent } from './component/invoice/invoice.component';
import { RfqComponent } from './component/rfq/rfq.component';
import { ReportAppointmentComponent } from './component/reports/report-appointment/report-appointment/report-appointment.component';
import { ReportPatientComponent } from './component/reports/report-patient/report-patient.component';
import { RecordFilterPipe } from './shared/record-filter.pipe';


@NgModule({
  declarations: [
    AppComponent,
    StudentComponent,
    CourseComponent,
    TeacherComponent,
    DashboardComponent,
    ClassComponent,
    ForbiddenComponent,
    InstituteLoginComponent,
    PrivilegeComponent,
    MedicalHistoryComponent,
    PatientComponent,
    SpecializationComponent,
    DoctorComponent,
    ScheduleComponent,
    AppointmentComponent,
    PrescriptionComponent,
    NotificationComponent,
    MedicationComponent,
    PaymentComponent,
    InvoiceComponent,
    RfqComponent,
    ReportAppointmentComponent,
    ReportPatientComponent,
    RecordFilterPipe
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    FormsModule,
    NgbModule,
    RouterModule,
    ReactiveFormsModule,
    NgSelectModule,
  ],
  providers: [
    AuthGuard,
    {
      provide:HTTP_INTERCEPTORS,
      useClass:AuthInterceptor,
      multi:true
    }],
  bootstrap: [AppComponent]
})
export class AppModule { }
