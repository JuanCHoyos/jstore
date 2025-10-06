import { map } from 'rxjs/operators';

export const extractData = <T>() => map((response: { data: T; message: string }) => response.data);
