import { HttpErrorResponse, HttpEvent, HttpHandlerFn, HttpRequest } from '@angular/common/http';
import { inject } from '@angular/core';
import { ApiResponse } from '@core/models/api-response.model';
import { MessageService } from 'primeng/api';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

export function httpErrorInterceptor(
  req: HttpRequest<unknown>,
  next: HttpHandlerFn,
): Observable<HttpEvent<unknown>> {
  const messageService = inject(MessageService);

  const getErrorMessage = (error: HttpErrorResponse): string => {
    return (error.error as ApiResponse<unknown>)?.message || 'Ocurrió un error inesperado';
  };

  const showMessageError = (error: HttpErrorResponse) => {
    messageService.clear();
    messageService.add({
      severity: 'error',
      summary: 'Error',
      detail: getErrorMessage(error),
      life: 50000,
    });
  };

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      showMessageError(error);

      return throwError(() => error);
    }),
  );
}
