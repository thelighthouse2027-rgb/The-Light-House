import type { StructureResolver } from 'sanity/structure';

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Content')
    .items([
      // 1. قسم Diving & Boat Trips المتفرع حسب التصنيف
      S.listItem()
        .title('⚓ Diving & Boat Trips')
        .child(
          S.list()
            .title('Services & Trips')
            .items([
              S.listItem()
                .title('🎓 Courses & Specialties')
                .child(
                  S.documentList()
                    .title('Courses & Specialties')
                    .filter('_type == "flexiblePage" && pageCategory == "courses"')
                ),
              S.listItem()
                .title('🧭 Daily Diving & Snorkel')
                .child(
                  S.documentList()
                    .title('Daily Diving & Snorkel')
                    .filter('_type == "flexiblePage" && pageCategory == "daily"')
                ),
              S.listItem()
                .title('🛥️ Boat Trips & Safaris')
                .child(
                  S.documentList()
                    .title('Boat Trips & Safaris')
                    .filter('_type == "flexiblePage" && pageCategory == "trips"')
                ),
              S.listItem()
                .title('📄 General & Uncategorized')
                .child(
                  S.documentList()
                    .title('General & Uncategorized')
                    .filter('_type == "flexiblePage" && (pageCategory == "general" || !defined(pageCategory))')
                ),
            ])
        ),

      S.divider(),

      // 2. كافة الصفحات المرنة
      S.listItem()
        .title('📚 Flexible Pages (All Pages)')
        .child(
          S.documentTypeList('flexiblePage').title('All Flexible Pages')
        ),

      S.divider(),

      // 3. باقي أنواع المستندات (Promo Banner, Reviews, Home SEO, إلخ)
      ...S.documentTypeListItems().filter(
        (item) => item.getId() !== 'flexiblePage'
      ),
    ]);
