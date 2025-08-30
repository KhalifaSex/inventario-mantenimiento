import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { AddPcComponent } from '../add-pc/add-pc.component';
import { MaintenanceLogComponent } from '../maintenance-log/maintenance-log.component';

export interface Equipment {
  id: number;
  name: string;
  pcs: number;
  maintenanceState: 'requerido' | 'normal' | 'critico';
  lastMaintenance: string;
  nextMaintenanceApprox: string;
  technician: string;
}

@Component({
  selector: 'app-equipment-list',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatToolbarModule,
    MatIconModule,
    MatButtonModule,
    MatDialogModule
  ],
  templateUrl: './equipment-list.component.html',
  styleUrls: ['./equipment-list.component.scss']
})
export class EquipmentListComponent {
  displayedColumns: string[] = [
    'id', 'name', 'pcs', 'maintenanceState', 'lastMaintenance', 'nextMaintenanceApprox', 'technician', 'actions'
  ];

  dataSource: Equipment[] = [
    { id: 1, name: 'PC Oficina 01', pcs: 1, maintenanceState: 'normal', lastMaintenance: '2025-08-01', nextMaintenanceApprox: '2025-11-01', technician: 'Carlos' },
    { id: 2, name: 'PC Oficina 02', pcs: 1, maintenanceState: 'requerido', lastMaintenance: '2025-06-10', nextMaintenanceApprox: '2025-09-10', technician: 'Ana' }
  ];

  constructor(private dialog: MatDialog) {}

  openAddPc() {
    const dialogRef = this.dialog.open(AddPcComponent, {
      width: '400px',
      maxWidth: '95vw'
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.dataSource.push({ id: this.dataSource.length + 1, ...result });
        this.dataSource = [...this.dataSource];
      }
    });
  }

  openMaintenanceLog() {
    const dialogRef = this.dialog.open(MaintenanceLogComponent, {
      width: '400px',   // mismo ancho que Add PC
      maxWidth: '95vw'
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        console.log('Mantenimiento registrado:', result);
      }
    });
  }
}
