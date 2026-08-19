export interface Paginated<T> {
  data: T[];
  links: {
    first: string | null;
    last: string | null;
    prev: string | null;
    next: string | null;
  };
  meta: {
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
  };
}

export interface ApiResource<T> {
  data: T;
}

export type Role =
  | "super_admin"
  | "school_admin"
  | "teacher"
  | "head_teacher"
  | "accountant"
  | "bursar"
  | "student"
  | "guardian";

export interface User {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  avatar_url: string | null;
  is_active: boolean;
  school_id: number | null;
  is_super_admin: boolean;
  roles: Role[];
  permissions: string[];
  staff_id: number | null;
  student_id: number | null;
  guardian_id: number | null;
}

export interface School {
  id: number;
  name: string;
  code: string;
  email: string | null;
  phone: string | null;
  address: string | null;
  logo_url: string | null;
  motto: string | null;
  currency: string;
  is_active: boolean;
  created_at: string;
}

export interface AcademicSession {
  id: number;
  school_id: number;
  name: string;
  start_date: string;
  end_date: string;
  is_current: boolean;
  terms?: Term[];
}

export interface Term {
  id: number;
  school_id: number;
  academic_session_id: number;
  name: string;
  sequence: number;
  start_date: string;
  end_date: string;
  is_current: boolean;
}

export interface ClassLevel {
  id: number;
  school_id: number;
  name: string;
  rank: number;
  arms?: ClassArm[];
  subjects?: Subject[];
}

export interface ClassArm {
  id: number;
  school_id: number;
  class_level_id: number;
  form_teacher_id: number | null;
  name: string;
  full_name: string;
  capacity: number | null;
  class_level?: ClassLevel;
  form_teacher?: Staff | null;
  enrolled_count?: number;
}

export interface Subject {
  id: number;
  school_id: number;
  name: string;
  code: string | null;
  is_core: boolean;
}

export interface Staff {
  id: number;
  school_id: number;
  user_id: number | null;
  staff_number: string;
  first_name: string;
  last_name: string;
  middle_name: string | null;
  full_name: string;
  gender: "male" | "female" | null;
  phone: string | null;
  email: string | null;
  designation: string | null;
  department: string | null;
  employment_date: string | null;
  status: "active" | "on_leave" | "terminated";
  has_login: boolean;
}

export interface Student {
  id: number;
  school_id: number;
  user_id: number | null;
  admission_number: string;
  first_name: string;
  last_name: string;
  middle_name: string | null;
  full_name: string;
  gender: "male" | "female";
  date_of_birth: string;
  admission_date: string | null;
  blood_group: string | null;
  address: string | null;
  status: "enrolled" | "graduated" | "withdrawn" | "suspended";
  has_login: boolean;
  current_class_arm?: ClassArm | null;
  guardians?: Guardian[];
}

export interface Guardian {
  id: number;
  school_id: number;
  user_id: number | null;
  first_name: string;
  last_name: string;
  full_name: string;
  phone: string;
  email: string | null;
  occupation: string | null;
  address: string | null;
  has_login: boolean;
  students?: (Student & { relationship: string; is_primary_contact: boolean })[];
}

export interface Enrollment {
  id: number;
  school_id: number;
  student_id: number;
  class_arm_id: number;
  academic_session_id: number;
  status: "active" | "promoted" | "repeated" | "transferred" | "withdrawn";
  student?: Student;
  class_arm?: ClassArm;
  academic_session?: AcademicSession;
}
