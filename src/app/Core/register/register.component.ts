import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AbstractControl, FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent implements OnInit {
  role: 'student' | 'tutor' | null = null;
  studentForm!: FormGroup;
  tutorForm!: FormGroup;
  studentSubmitted = false;
  tutorSubmitted = false;
  studentSuccess = false;
  tutorPendingApproval = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private fb: FormBuilder
  ) {}

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      const r = params['role']?.toLowerCase();
      if (r === 'student' || r === 'tutor') {
        this.role = r;
      } else {
        this.role = null;
      }
    });

    this.studentForm = this.fb.group({
      fullName: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(8)]],
      confirmPassword: ['', Validators.required],
      level: [''],
      goal: ['']
    }, { validators: this.passwordMatch });

    this.tutorForm = this.fb.group({
      fullName: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(8)]],
      confirmPassword: ['', Validators.required],
      qualifications: ['', Validators.required],
      experience: ['', [Validators.required, Validators.minLength(50)]],
      hourlyRate: ['', [Validators.required, Validators.min(1)]]
    }, { validators: this.passwordMatch });
  }

  passwordMatch(g: AbstractControl) {
    const form = g as FormGroup;
    const p = form.get('password')?.value;
    const c = form.get('confirmPassword')?.value;
    return p === c ? null : { mismatch: true };
  }

  setRole(r: 'student' | 'tutor') {
    this.role = r;
    this.router.navigate([], { queryParams: { role: r }, queryParamsHandling: 'merge' });
  }

  onStudentSubmit() {
    this.studentSubmitted = true;
    if (this.studentForm.invalid) return;
    // TODO: call auth/API to create student account
    this.studentSuccess = true;
  }

  onTutorSubmit() {
    this.tutorSubmitted = true;
    if (this.tutorForm.invalid) return;
    // TODO: call API to submit tutor application (pending approval)
    this.tutorPendingApproval = true;
  }

  goToLogin() {
    this.router.navigate(['/login']);
  }

  goHome() {
    this.router.navigate(['/home']);
  }
}
