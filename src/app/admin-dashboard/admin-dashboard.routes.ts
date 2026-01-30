import { Routes } from "@angular/router";
import { AdminDashboardLayout } from "./layouts/admin-dashboard-layout/admin-dashboard-layout";
import { ProductAdminPage } from "./pages/product-admin-page/product-admin-page";
import { IsAdminGuard } from "@auth/guards/is-admin.guard";
import { ProductsAdmin } from "./pages/products-admin/products-admin";

export const adminDashboardRoutes: Routes = [
    {
        path: '',
        component: AdminDashboardLayout,
        canMatch: [IsAdminGuard],
        children: [
            {
                path: 'products',
                component: ProductAdminPage
            },
            {
                path: 'products/:id',
                component: ProductsAdmin
            },
            {
                path: '**',
                redirectTo: 'products'
            },


        ]
    }
]

export default adminDashboardRoutes;