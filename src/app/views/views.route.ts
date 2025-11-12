import type { Route } from '@angular/router'
import { IndexComponent } from './dashboards/index/index.component'
import { AnalyticsComponent } from './dashboards/analytics/analytics.component'
import { EcommerceComponent } from './dashboards/ecommerce/ecommerce.component'
import { WidgetComponent } from './widget/widget.component'
import { Title } from '@angular/platform-browser'
import { RolesComponent } from '@/app/roles/roles.component'
import { PermissionsComponent } from '@/app/permissions/permissions.component'
import { PharmNewComponent } from '@/app/pharm-new/pharm-new.component'
import { LeadComponent } from '@/app/lead/lead.component'
import { CreateLeadComponent } from '../create-lead/create-lead.component'
import { TechLeadsComponent } from '../tech-leads/tech-leads.component'
import { PharmLeadsComponent } from '../pharm-leads/pharm-leads.component'
import { AttendanceComponent } from '../attendance/attendance.component'
import { MonthlyAttendanceComponent } from '../monthly-attendance/monthly-attendance.component'
import { LeaveComponent } from '../leave/leave.component'
import { LeaveTypeComponent } from '../leave-type/leave-type.component'
import { LeadcategoryComponent } from '../leadcategory/leadcategory.component'
import { UserComponent } from '../user/user.component'
import { ProductInfoComponent } from '../product-info/product-info.component'
import { TechnicalNewComponent } from '../technical-new/technical-new.component'
import { ForgetPassComponent } from '../forget-pass/forget-pass.component'
import { PrivacyPolicyComponent } from '../privacy-policy/privacy-policy.component'
import { AddUserComponent } from '../add-user/add-user.component'
import { PartnerComponent } from '../partner/partner.component'
import { NewPartnerComponent } from '../new-partner/new-partner.component'
import { PartnerCompaniesComponent } from '../partner-companies/partner-companies.component'
import { AddCompanyComponent } from '../add-company/add-company.component'

// import { DashboardComponent } from './dashboard/dashboard.component'

export const VIEWS_ROUTES: Route[] = [
  {
    path: 'ui',
    loadChildren: () =>
      import('./ui/ui-pages.route').then((mod) => mod.UI_PAGES_ROUTES),
  },
  {
    path: 'extended',
    loadChildren: () =>
      import('./extended-ui/extended-ui.route').then(
        (mod) => mod.EXTENDED_UI_ROUTES
      ),
  },
  {
    path: 'icons',
    loadChildren: () =>
      import('./icons/icons.route').then((mod) => mod.ICONS_ROUTES),
  },
  {
    path: 'charts',
    loadChildren: () =>
      import('./apex-charts/charts.route').then((mod) => mod.CHARTS_ROUTES),
  },
  {
    path: 'forms',
    loadChildren: () =>
      import('./forms/form.route').then((mod) => mod.FORMS_ROUTES),
  },
  {
    path: 'tables',
    loadChildren: () =>
      import('./tables/tables.route').then((mod) => mod.TABLES_ROUTES),
  },
  {
    path: 'maps',
    loadChildren: () =>
      import('./maps/maps.route').then((mod) => mod.MAP_ROUTES),
  },
  {
    path: 'ui',
    loadChildren: () =>
      import('./ui/ui-pages.route').then((mod) => mod.UI_PAGES_ROUTES),
  },
  {
    path: 'pages',
    loadChildren: () =>
      import('./utility/pages.route').then((mod) => mod.PAGES_ROUTES),
  },
  {
    path: 'apps',
    loadChildren: () =>
      import('./apps/apps.route').then((mod) => mod.APPS_ROUTES),
  },
  {
    path: 'index',
    component: IndexComponent,
    data: { title: 'Index' },
  },
  {
    path: 'analytics',
    component: AnalyticsComponent,
    data: { title: 'Analytics' },
  },
  {
    path: 'ecommerce',
    component: EcommerceComponent,
    data: { title: 'Ecommerce' },
  },

  {
    path: 'widgets',
    component: WidgetComponent,
    data: { title: 'Widget' },
  },
  {
    path: 'auth/roles',
    component: RolesComponent,
    data: { title: 'Roles' },
  },
  {
    path: 'permissions',
    component: PermissionsComponent,
    data: { title: 'Roles' },
  },
  {
    path: 'user',
    component: UserComponent,
    data: { title: 'Roles' },
  },
  {
    path: 'add-user',
    component: AddUserComponent,
    data: { title: 'Roles' },
  },
  {
    path: 'pharm-new',
    component: PharmNewComponent,
    data: { title: 'db-management' },
  },
  {
    path: 'product-info',
    component: ProductInfoComponent,
    data: { title: 'db-management' },
  },
  {
    path: 'tech-new',
    component: TechnicalNewComponent,
    data: { title: 'db-management' },
  },
  {
    path: 'create-leads',
    component: CreateLeadComponent,
    data: { title: 'leads' },
  },
  {
    path: 'current-leads',
    component: LeadComponent,
    data: { title: 'leads' },
  },
  {
    path: 'lead-category',
    component: LeadcategoryComponent,
    data: { title: 'leads' },
  },
  {
    path: 'pharm-leads',
    component: PharmLeadsComponent,
    data: { title: 'leads' },
  },
  {
    path: 'tech-leads',
    component: TechLeadsComponent,
    data: { title: 'leads' },
  },
  {
    path: 'attendance',
    component: AttendanceComponent,
    data: { title: 'attendance' },
  },
  {
    path: 'month-attendance',
    component: MonthlyAttendanceComponent,
    data: { title: 'attendance' },
  },
  {
    path: 'leave',
    component: LeaveComponent,
    data: { title: 'attendance' },
  },
  {
    path: 'leave-type',
    component: LeaveTypeComponent,
    data: { title: 'attendance' },
  },
  {
    path: 'forget-password',
    component: ForgetPassComponent,
    data: { title: 'settings' },
  },
  {
    path: 'privacy-policy',
    component: PrivacyPolicyComponent,
    data: { title: 'settings' },
  },
  {
    path: 'partner-list',
    component: PartnerComponent,
    data: { title: 'partner' },
  },
  {
    path: 'add-partner',
    component: NewPartnerComponent,
    data: { title: 'partner' },
  },
  {
    path: 'partners-company',
    component: PartnerCompaniesComponent,
    data: { title: 'partner' },
  },
  {
    path: 'add-company',
    component: AddCompanyComponent,
    data: { title: 'partner' },
  },

]
