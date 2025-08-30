import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';

@Component({
  selector: 'app-add-pc',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule
  ],
  templateUrl: './add-pc.component.html',
  styleUrls: ['./add-pc.component.scss']
})
export class AddPcComponent {
  form: FormGroup;

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      name: ['', Validators.required],
      pcs: [1, [Validators.required, Validators.min(1)]],
      maintenanceState: ['normal', Validators.required],
      lastMaintenance: ['', Validators.required],
      nextMaintenanceApprox: ['', Validators.required],
      technician: ['', Validators.required]
    });
  }

  submit() {
    if (this.form.valid) {
      console.log('Nuevo PC:', this.form.value);
      // Aquí luego se conectará con backend para guardar
    }
  }
}
