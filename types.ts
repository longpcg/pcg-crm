
export enum UserRole {
  ADMIN = 'Quản trị viên',
  SALES = 'Kinh doanh'
}

export interface User {
  id: number;
  name: string;
  role: UserRole;
  password: string;
}

export enum DataQuality {
  QUALITY = 'Chất lượng',
  ERROR = 'Lỗi'
}

export enum CustomerPotential {
  HIGH = 'Cao',
  MEDIUM = 'Trung bình',
  LOW = 'Thấp'
}

export interface Customer {
  id: string;
  name: string;
  address: string;
  phoneNumber: string;
  needs: string;
  source: string;
  assignedSalespersonId: number;
  classification: string;
  infoGathered: string;
  dataQuality: DataQuality;
  proposedSolution: string;
  potential: CustomerPotential;
  contactDate: string;
}

export enum Region {
  NORTH = 'Miền Bắc',
  SOUTH = 'Miền Nam'
}

export enum ProductMaterial {
  ALUMINUM = 'Nhôm',
  INOX_201 = 'Inox 201',
  INOX_304 = 'Inox 304'
}

export interface Order {
  id: string;
  customerId: string;
  shippingAddress: string;
  phoneNumber: string;
  region: Region;
  productId: string;
  sets: number;
  material: ProductMaterial;
  hasRail: boolean;
  totalLength: number;
  totalPrice: number;
  installationDate: string;
}