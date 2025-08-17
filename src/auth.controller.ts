import { Controller, Post } from "@nestjs/common";
import { AuthService } from "./auth/auth.service";

@Controller()
export class AuthController{
    constructor(private AuthService: AuthService) {}
    @Post('signup')
    signup(){
        return 'i am asigned up';
    }

    @Post('sigin')
    sign() {
        return 'i am asign in';
    }
}