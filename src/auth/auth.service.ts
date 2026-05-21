import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from 'src/prisma/prisma.service';
import * as bcrypt from 'bcrypt';
import { Role } from 'generated/prisma';
import { LoginDto, RegisterDto } from './dto/auth.dto';
import { User } from '@prisma/client';

@Injectable()
export class AuthService {
    constructor(
        private prisma: PrismaService,
        private jwtService: JwtService
    ) {}

    async register(body:RegisterDto){
        const hashedPassword = await bcrypt.hash(body.password, 10);

        const result = await this.prisma.$transaction(async(tx)=>{
            const tenant= await tx.tenant.create({
                data:{
                    name: body.companyName
                }
            })
            const user = await tx.user.create({
                data:{
                    email: body.email,
                    passwordHash: hashedPassword,
                    firstName: body.firstName,
                    lastName: body.lastName,
                    tenantId: tenant.id,
                    role: 'OWNER'
                }
        })
        return user;
    })
    return this.generateToken(result);

    }
    async login(body:LoginDto){
        const user = await this.prisma.user.findUnique({
            where:{
                email: body.email
            }
        })
        if(!user || !await bcrypt.compare(body.password, user.passwordHash)){
            throw new Error('Invalid credentials');
        }   
        return this.generateToken(user);
    }  


    private generateToken(user:User){
        const payload = { sub: user.id, email: user.email, tenantId: user.tenantId, role: user.role };
        return this.jwtService.sign(payload);
    }
}
