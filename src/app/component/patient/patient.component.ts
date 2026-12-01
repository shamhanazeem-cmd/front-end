import { Component, OnInit } from '@angular/core';
import { PatientService } from '../services/api/patient/patient.service';
import { MedicalHistoryService } from '../services/api/medicalhistory/medicalhistory.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { StatusService } from '../services/api/status/status.service';


@Component({
  selector: 'app-patient',
  templateUrl: './patient.component.html',
  styleUrls: ['./patient.component.scss']
})
export class PatientComponent implements OnInit {
  patientForm!: FormGroup;
  patients: any[] = [];
  allpatientMedicalHistory: any[] = [];
  allStatuses: any[] = [];
  isEditPatient: boolean = false;
  editingPatientId: string | null = null;
  isLoadingPatients: boolean = false;
  isLoadingMedicalHistory: boolean = false;

  // Pagination properties
  currentPage: number = 0;
  pageSize: number = 10;
  totalPages: number = 0;
  totalElements: number = 0;
  hasNext: boolean = false;
  hasPrevious: boolean = false;
  

  constructor(
    private formBuilder: FormBuilder,
    private patientService: PatientService,
    private medicalHistoryService: MedicalHistoryService,
    private statusService: StatusService,

  ) { }

  ngOnInit(): void {
    this.initFormGroup();
    this.loadMedicalHistories();
    this.loadPatients();
    this.loadStatus();
  }

  initFormGroup() {
    this.patientForm = this.formBuilder.group({

      fullName: ['', Validators.required],
      nic: ['', [Validators.required,]],
      dob: ['', Validators.required],
      gender: ['', Validators.required],
      address: ['', Validators.required],
      contactNo: ['', [Validators.required]],
      email: ['', [Validators.required,]],
     patientMedicalHistory: ['', Validators.required],
      status: ['', Validators.required],
      createdBy: [{ value: '', disabled: true }],
      createdDate: [{ value: '', disabled: true }],
      modifyBy: [{ value: '', disabled: true }],
      modifyDate: [{ value: '', disabled: true }]
    });
  }

  get f() {
    return this.patientForm.controls;
  } GetAllPatient() {

  }


  // Load statuses
  loadStatus() {
    this.statusService.GetAllStatus().subscribe({
      next: (response) => {
        console.log("Data ", response);

        this.allStatuses = response.data?.dataList || response.data || response;
      },
      error: (error) => {
        console.error('Error loading statuses:', error);
        this.allStatuses = [];
      }
    });
  }

  loadMedicalHistories() {
    this.isLoadingMedicalHistory = true;
    this.medicalHistoryService.getAllMedicalHistories().subscribe({
      next: (response) => {
        console.log("Data : 2", response);

        this.allpatientMedicalHistory = response.data?.dataList || [];
        this.isLoadingMedicalHistory = false;
      },
      error: (error) => {
        console.error('Error loading medical histories:', error);
        this.isLoadingMedicalHistory = false;
      }
    });
  }

  loadPatients(page: number = this.currentPage, size: number = this.pageSize) {
    this.isLoadingPatients = true;
    this.patientService.getAllPatients(page, size).subscribe({
      next: (response) => {
        this.patients = response.data.dataList;
        this.currentPage = response.data.pageNumber;
        this.totalPages = response.data.totalPages;
        this.totalElements = response.data.totalElements;
        this.hasNext = response.data.hasNext;
        this.hasPrevious = response.data.hasPrevious;
        this.isLoadingPatients = false;
      },
      error: (error) => {
        console.error('Error loading patients:', error);
        this.isLoadingPatients = false;
      }
    });
  }

  goToPage(page: number): void {
    if (page >= 0 && page < this.totalPages) {
      this.currentPage = page;
      this.loadPatients(page, this.pageSize);
    }
  }

  nextPage(): void {
    if (this.hasNext) {
      this.currentPage++;
      this.loadPatients(this.currentPage, this.pageSize);
    }
  }

  previousPage(): void {
    if (this.hasPrevious) {
      this.currentPage--;
      this.loadPatients(this.currentPage, this.pageSize);
    }
  }

  onPageSizeChange(event: any): void {
    this.pageSize = +event.target.value;
    this.currentPage = 0;
    this.loadPatients(this.currentPage, this.pageSize);
  }
  
  SavePatient() {
    if (this.patientForm.invalid) {
      this.markFormGroupTouched();
      return;
    }

    const formData = this.patientForm.value;
    console.log("Data :", formData);

    if (this.isEditPatient && this.editingPatientId !== null) {

      const updatedData = { ...formData, id: this.editingPatientId };
      this.patientService
        .createPatient(updatedData, 'Edit')
        .subscribe({
          next: () => {
            this.loadPatients();
            this.closeForm();
          },
          error: err => console.error(err)
        });
    } else {
      this.patientService
        .createPatient(formData, 'Add')
        .subscribe({
          next: () => {
            this.loadPatients();
            this.closeForm();
          },
          error: err => console.error(err)
        });
    }
  }


  GetPatientById(id: string) {
    this.patientService.getPatientsById(id).subscribe({
      next: (response) => {
       const patient= response.data.dataList[0];
        this.patientForm.patchValue({
          id: patient.id,
          fullName:patient.fullName,
          nic:patient.nic,
          dob:patient.dob,
          gender:patient.gender,
          address: patient.address,
          contactNo: patient.contactNo,
          email: patient.email,
          patientMedicalHistory:patient.medicalHistory?.id,
          createdBy:patient.createdBy,
          createdDate:patient.createdDate,
          modifyBy: patient.modifyBy,
          modifyDate:patient.modifyDate
        });
        this.isEditPatient = true;
        this.showForm = true;
        this.editingPatientId = id;
      },
      error: (error) => {
        console.error('Error fetching patient:', error);
      }
    });
  }

  DeleteById(id: string) {
    if (confirm('Are you sure you want to delete this patient?')) {
      this.patientService.deletePatientById(id).subscribe({
        next: (response) => {
          console.log('Patient deleted:', response);
          this.loadPatients(this.currentPage, this.pageSize);
        },
        error: (error) => {
          console.error('Error deleting patient:', error);
        }
      });
    }
  }

  showForm = false;
  searchText = '';
  statusFilter = '';

  openCreate(): void {
    this.resetForm();
    this.showForm = true;
  }

  closeForm(): void {
    this.resetForm();
    this.showForm = false;
  }

  clearFilters(): void {
    this.searchText = '';
    this.statusFilter = '';
  }

  resetForm() {
    this.patientForm.reset({
      id: 0,
      fullName: '',
      nic: '',
      dob: '',
      gender: '',
      address: '',
      contactNo: '',
      email: '',
      patientMedicalHistory: '',
      createdBy: '',
      createdDate: '',
      modifyBy: '',
      modifyDate: ''
    });
    this.isEditPatient = false;
    this.editingPatientId = null;
  }

  private markFormGroupTouched() {
    Object.keys(this.patientForm.controls).forEach(key => {
      const control = this.patientForm.get(key);
      control?.markAsTouched();
    });
  }

}
