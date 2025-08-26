export interface SeedDbLog {
  started: string;
  completed: string;
}

export interface CreationLogs {
  seed_db: SeedDbLog;
  create_db: SeedDbLog;
  migrate_db: SeedDbLog;
  create_user: SeedDbLog;
}

export interface Tenant {
  id: string;
  name: string;
  is_active: number;
  tenancy_db_name: string;
  no_of_users: number;
  no_of_profiles: number;
  data: JSON;
  created_by: string | null;
  updated_by: string | null;
  creation_logs: CreationLogs;
  deleted_at: string | null;
  created_at: string;
  updated_at: string;
  email: string;
  full_name: string;
  mobile_no: string;
  request_tenant_id: string | null;
}

export interface LoginDataItem {
  tenant: Tenant;
  id: string;
  name: string;
  domain: string;
}

export interface LoginResponse {
  data: LoginDataItem[];
  count: number;
}
