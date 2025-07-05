import React from "react";
import { File } from "lucide-react";
import { useTranslation } from "react-i18next";

export const DocumentsPage: React.FC = () => {
  const { t } = useTranslation();

  const documents = [
    {
      id: 1,
      name: "User Manual.pdf",
      type: "PDF",
      size: "2.5 MB",
      lastModified: "2024-03-15",
    },
    {
      id: 2,
      name: "Installation Guide.pdf",
      type: "PDF",
      size: "1.8 MB",
      lastModified: "2024-03-14",
    },
    {
      id: 3,
      name: "API Documentation.md",
      type: "Markdown",
      size: "500 KB",
      lastModified: "2024-03-13",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
          {t("navigation.documents")}
        </h1>
        <button className="btn btn-primary">
          <File className="w-4 h-4 mr-2" />
          {t("documents.upload")}
        </button>
      </div>

      <div className="card">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-700">
                <th className="text-left py-3 px-4">{t("documents.name")}</th>
                <th className="text-left py-3 px-4">{t("documents.type")}</th>
                <th className="text-left py-3 px-4">{t("documents.size")}</th>
                <th className="text-left py-3 px-4">
                  {t("documents.lastModified")}
                </th>
                <th className="text-right py-3 px-4">
                  {t("documents.actions")}
                </th>
              </tr>
            </thead>
            <tbody>
              {documents.map((doc) => (
                <tr
                  key={doc.id}
                  className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50"
                >
                  <td className="py-3 px-4">
                    <div className="flex items-center">
                      <File className="w-4 h-4 mr-2 text-gray-500" />
                      {doc.name}
                    </div>
                  </td>
                  <td className="py-3 px-4">{doc.type}</td>
                  <td className="py-3 px-4">{doc.size}</td>
                  <td className="py-3 px-4">{doc.lastModified}</td>
                  <td className="py-3 px-4 text-right">
                    <button className="btn btn-outline py-1 px-3">
                      {t("documents.download")}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
