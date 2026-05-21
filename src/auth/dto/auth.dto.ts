import { IsEmail, IsNotEmpty, IsOptional, IsString, MinLength } from 'class-validator';

// Kayıt olurken beklediğimiz kesin kurallar
export class RegisterDto {
  @IsEmail({}, { message: 'Lütfen geçerli bir e-posta adresi girin.' })
  email!: string;

  @IsString()
  @MinLength(6, { message: 'Şifre en az 6 karakter olmalıdır.' })
  password!: string;

  @IsString()
  @IsNotEmpty({ message: 'İsim alanı boş bırakılamaz.' })
  firstName!: string;

  @IsString()
  @IsOptional() // Soyisim zorunlu değil
  lastName?: string;

  @IsString()
  @IsNotEmpty({ message: 'Firma adı boş bırakılamaz.' })
  companyName!: string;
}

// Giriş yaparken beklediğimiz kurallar
export class LoginDto {
  @IsEmail({}, { message: 'Geçerli bir e-posta formatı gerekli.' })
  email!: string;

  @IsString()
  @IsNotEmpty({ message: 'Şifre boş olamaz.' })
  password!: string;
}