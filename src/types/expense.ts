export interface ExpensePhotoUploadDTO {
  photo: {
    uri: string;
    name: string;
    type: string;
  };
  latitude: number;
  longitude: number;
  upload_date: string;
  network_type: string;
  battery_level: number;
  amount: number;
  expense_type: string;
  expense_date: string;
}
