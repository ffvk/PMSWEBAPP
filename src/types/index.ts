export type AudienceDataType = {
  id: number;
  name: string;
  email: string;
  company: string;
  phone: string;
  position: string;
  lastLogin: string;
  checked: boolean;
};



export type CompanyDataType = {
  id: number;
  company: string;
  address: string;
  email: string;
  phone: string;
  contact_person: string;
  checked: boolean;
};

export type TableHeaderDataType = {
  id: number;
  inputId: string;
  label: string;
};

export type TaskDataType = {
  id: number;
  taskName: string;
  status: string;
  startDate: string;
  dueDate: string;
  assignedTo: string;
  priority: string;
};

export type LeadsDataType = {
  id: number;
  name: string;
  address: string;
  phone: string;
  email: string;
  company: string;
  description: string;
};

export type CustomerDataType = {
  customerId: number;
  name: string;
  phone: string;
  group: string;
  customerType: number;
  creditLimit: number;
  openingBalance: number;
  debit: string;
  credit: string;
  closingBalance: string;
  isChecked: boolean;
};

export type AllEmployeeDataType = {
  image: string;
  employeeId: number;
  name: string;
  section: string;
  phone: string;
  presentAddress: string;
};

export type AttendanceDataType = {
  date: string;
  name: string;
  employeeId: number;
  division: string;
  shift: string;
};

export type AllCustomerDataType = {
  name: string;
  userName: string;
  lastActive: string;
  dateRegistered: string;
  email: string;
  orders: number;
  totalSpent: number;
  city: string;
  postalCode: number;
  aov: number;
};

export type AllProductDataType = {
  id: number;
  product_name: string;
  category: string;
  sku: number;
  image: string;
  stock: number;
  price: number;
  sales: number;
  rating: number;
  published: string;
};

export type Option = {
  value: string;
  label: string;
};

export type CategoryDataType = {
  id: number;
  category_name: string;
  description: string;
  slug: string;
  count: number;
  image: string;
};

export type OrderListDataType = {
  order_id: number;
  customer_name: string;
  status: string;
  product_number: number;
  price: number;
  badge: string;
  delivery_status: string;
  order_date: string;
  payment_method: string;
};

export interface EventApi {
  id: string;
  title: string;
  start: string | Date;
  classNames: string[];
  allDay?: boolean;
  extendedProps?: { category: string };
}

export interface EmailDataType {
  id: number;
  name: string;
  email_content: string;
}

export type RoleDataType = {
  role_id: number;
  role_name?: string;
  is_active?: boolean;

}

export type MenuItem = {
  menu_id: number;
  menu_name: string;
  icon_name: string;
  parent_id: number | null;
  url: string;
  children?: MenuItem[];
};

export type PermissionDataType = {
  // role_permission_id: string;
  // permission_name?: string;
  role_name?: string;
  role_id?: number;
  // permissions: { permission_id: number; permission_name: string }[];
  menus: { menu_id: number; menu_name: string }[];
  // permission_id?: number;
  // menu_name?: string;
  // is_active?: boolean;
};


export type StateDataType = {
  state_code: string;
  is_active: boolean;
  state_id: string;
  state_name: string;
}


export type SubscriptionPlanDataType = {
  subscription_plan_id: string;
  subscription_plan_name?: string;
  description?: string;
  price?: number;
  currency?: string;
  billing_cycle?: string;
  trial_period_days?: number;
  imageProcessingLimit?: number;
  is_active?: boolean;

};


// export type ConvertedFileType = {
//   file_id: number;
//   original_file_name: string;
//   original_file_size: float;
//   original_file_type: string;
//   original_file_path: string;
//   converted_file_name: string;
//   converted_file_size: float;
//   converted_file_type: string;
//   converted_file_path: string;
//   convert_type: string;
//   file_status: string;
//   user_id: number;
// }


export type FeedBackDataType = {
  name: string;
  email: string;
  feed_back_type: string;
  message: string;
  feed_back_status: string;
  is_active: boolean;
  comment: string;
  created_by_name: string;
  resolved_by_name: string;
  created_at: string;

}


export type FeedBackStatusDataType = {
  feed_back_status: string;
  comment: string;
}
