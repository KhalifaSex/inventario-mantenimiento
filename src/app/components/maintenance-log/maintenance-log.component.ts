import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';

@Component({
  selector: 'app-maintenance-log',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
    MatDatepickerModule,
    MatNativeDateModule
  ],
  templateUrl: './maintenance-log.component.html',
  styleUrls: ['./maintenance-log.component.scss']
})
export class MaintenanceLogComponent {
  form: FormGroup;

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      equipmentName: ['', Validators.required],
      maintenanceDate: ['', Validators.required],
      performedBy: ['', Validators.required],
      notes: [''],
      status: ['normal', Validators.required]
    });
  }

  submit() {
    if (this.form.valid) {
      console.log('Registro de mantenimiento:', this.form.value);
      // Aquí luego se conectará con backend para guardar
    }
  }
}
