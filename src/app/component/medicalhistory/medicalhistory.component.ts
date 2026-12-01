import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MedicalHistoryService } from '../services/api/medicalhistory/medicalhistory.service';
import { StatusService } from '../services/api/status/status.service';

@Component({
  selector: 'app-medicalhistory',
  templateUrl: './medicalhistory.component.html',
  styleUrls: ['./medicalhistory.component.scss']
})
export class MedicalHistoryComponent implements OnInit {
  medicalHistoryForm!: FormGroup;
  medicalHistories: any[] = [];
  isEdit: boolean = false;
  editingMedicalHistoryId: number | null = null;
  isLoadingMedicalHistory: boolean = false;
  allStatuses: any[] = [];

  // Pagination properties
  currentPage: number = 0;
  pageSize: number = 10;
  totalPages: number = 0;
  totalElements: number = 0;
  hasNext: boolean = false;
  hasPrevious: boolean = false;

  constructor(
    private formBuilder: FormBuilder,
    private medicalHistoryService: MedicalHistoryService,
    private statusService: StatusService
  ) { }

  ngOnInit(): void {
    this.initFormGroup();
    this.loadMedicalHistories();
    this.loadStatuses();
  }

  initFormGroup() {
    this.medicalHistoryForm = this.formBuilder.group({
      allergies: ['', Validators.required],
      pastSurgeries: [''],
      chronicConditions: ['', Validators.required],
      medicalHistory: ['', Validators.required],
      createdBy: [{ value: '', disabled: true }],
      createdDate: [{ value: '', disabled: true }],
      modifyBy: [{ value: '', disabled: true }],
      modifyDate: [{ value: '', disabled: true }],
      status: ['', Validators.required]
    });
  }

  // Convenience getter for easy access to form controls
  get f() {
    return this.medicalHistoryForm.controls;
  }

  loadStatuses() {
    this.statusService.GetAllStatus().subscribe({
      next: (response) => {
        console.log('Statuses:', response);
        this.allStatuses = response.data?.dataList || response.data || response;
      },
      error: (error) => {
        console.error('Error loading statuses:', error);
        this.allStatuses = [];
      }
    });
  }

  loadMedicalHistories(page: number = this.currentPage, size: number = this.pageSize) {
    this.isLoadingMedicalHistory = true;
    this.medicalHistoryService.getAllMedicalHistories(page, size).subscribe({
      next: (response) => {
        console.log('Medical Histories:', response);
        this.medicalHistories = response.data.dataList;

        this.currentPage = response.data.pageNumber;
        this.totalPages = response.data.totalPages;
        this.totalElements = response.data.totalElements;
        this.hasNext = response.data.hasNext;
        this.hasPrevious = response.data.hasPrevious;

        this.isLoadingMedicalHistory = false;
      },
      error: (error) => {
        console.error('Error loading medical histories:', error);
        this.isLoadingMedicalHistory = false;
      }
    });
  }

  // Pagination methods
  goToPage(page: number): void {
    if (page >= 0 && page < this.totalPages) {
      this.currentPage = page;
      this.loadMedicalHistories(page, this.pageSize);
    }
  }

  nextPage(): void {
    if (this.hasNext) {
      this.currentPage++;
      this.loadMedicalHistories(this.currentPage, this.pageSize);
    }
  }

  previousPage(): void {
    if (this.hasPrevious) {
      this.currentPage--;
      this.loadMedicalHistories(this.currentPage, this.pageSize);
    }
  }

  onPageSizeChange(event: any): void {
    this.pageSize = +event.target.value;
    this.currentPage = 0;
    this.loadMedicalHistories(this.currentPage, this.pageSize);
  }

  // Save or update
  saveMedicalHistory() {
    if (this.medicalHistoryForm.invalid) {
      this.markFormGroupTouched();
      return;
    }

    const formData = this.medicalHistoryForm.value;

    if (this.isEdit && this.editingMedicalHistoryId !== null) {
      const updatedData = { ...formData, id: this.editingMedicalHistoryId }
      this.medicalHistoryService
        .createMedicalHistory(updatedData, 'Edit')
        .subscribe({
          next: () => {
            this.loadMedicalHistories();
            this.closeForm();
          },
          error: err => console.error(err)
        });
    } else {
      this.medicalHistoryService
        .createMedicalHistory(formData, 'Add')
        .subscribe({
          next: () => {
            this.loadMedicalHistories();
            this.closeForm();
          },
          error: err => console.error(err)
        });
    }
  }


  GetMedicalHistoryById(id: number) {
    this.medicalHistoryService.GetMedicalHistoryById(id).subscribe({
      next: (response) => {
        console.log('Getdata:', response);

        const mh = response.data.dataList[0];

        this.medicalHistoryForm.patchValue({
          id: mh.id,
          allergies: mh.allergies,
          pastSurgeries: mh.pastSurgeries,
          chronicConditions: mh.chronicConditions,
          medicalHistory: mh.medicalHistory,
          createdBy: mh.createdBy,
          createdDate: mh.createdDate,
          modifyBy: mh.modifyBy,
          modifyDate: mh.modifyDate,
          status: mh.status?.id || mh.status
        });
        this.isEdit = true;
        this.showForm = true;
        this.editingMedicalHistoryId = mh.id;
      },
      error: (error) => console.error('Error loading by ID:', error)
    });
  }

  deleteById(id: number) {
    if (confirm('Are you sure you want to delete this record?')) {
      this.medicalHistoryService.DeleteMedicalHistoryById(id).subscribe({
        next: (response) => {
          console.log('Deleted:', response);
          this.loadMedicalHistories(this.currentPage, this.pageSize);
        },
        error: (error) => console.error('Error deleting:', error)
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
    this.medicalHistoryForm.reset({
      id: 0,
      allergies: '',
      pastSurgeries: '',
      chronicConditions: '',
      medicalHistory: '',
      createdBy: '',
      createdDate: '',
      modifyBy: '',
      modifyDate: '',
      status: ''
    });
    this.isEdit = false;
    this.editingMedicalHistoryId = null;
  }

  private markFormGroupTouched() {
    Object.keys(this.medicalHistoryForm.controls).forEach(key => {
      const control = this.medicalHistoryForm.get(key);
      control?.markAsTouched();
    });
  }
}