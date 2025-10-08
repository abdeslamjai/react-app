import { Injectable } from '@nestjs/common';

@Injectable()
export class UsersService {
    Add() {
        return 'add page';
    }

    FindAll() {
        return 'find all page';
    }

    FindOne(id: string) {
        return 'find one page';
    }

    Update(id: string) {
        return 'update page';
    }

    Delete(id: string) {
        return 'delete page';
    }

    Search() {
        return 'search page';
    }
}
