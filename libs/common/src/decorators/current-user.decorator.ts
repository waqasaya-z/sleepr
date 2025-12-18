import { createParamDecorator, ExecutionContext } from "@nestjs/common";
import { UserDto } from "../dto";

function getUserByContext(context: ExecutionContext): UserDto {
    const ctx = context.switchToHttp();
    const request = ctx.getRequest();
    return request.user;
}

export const CurrentUser = createParamDecorator((data: unknown, context: ExecutionContext) => getUserByContext(context))