import {
  Component,
  inject,
  Renderer2,
  type OnDestroy,
  type OnInit,
} from '@angular/core'
import { RouterModule } from '@angular/router'
import { credits, currentYear } from '@common/constants'

@Component({
    selector: 'app-auth-layout',
    imports: [RouterModule],
    template: `
    <div class="account-page">
      <div class="container-fluid p-0">
        <div class="row align-items-center g-0">
          <div class="col-xl-5">
            <router-outlet />
          </div>
          <div class="col-xl-7">
            <div class="account-page-bg p-md-5 p-4">
              <div class="text-center">
                <div class="auth-image">
                  <img
                    src="assets/images/auth-images.svg"
                    class="mx-auto img-fluid"
                    alt="images"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
    styles: ``
})
export class AuthLayoutComponent implements OnInit, OnDestroy {
  private renderer = inject(Renderer2)

  ngOnInit(): void {
    this.renderer.addClass(document.body, 'bg-primary-subtle')
  }

  ngOnDestroy(): void {
    this.renderer.removeClass(document.body, 'bg-primary-subtle')
  }
}
