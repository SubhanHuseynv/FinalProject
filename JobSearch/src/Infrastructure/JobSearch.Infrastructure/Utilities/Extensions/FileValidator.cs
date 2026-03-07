using JobSearch.Infrastructure.Utilities.Enums;
using Microsoft.AspNetCore.Http;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Infrastructure.Utilities.Extensions
{
    internal static class FileValidator
    {
        public static bool TypeValidate(this IFormFile file, string FileType)
        {
            if (!file.ContentType.Contains(FileType))
                return false;

            return true;
        }

        public static bool SizeValidate(this IFormFile file, int size, FileSize fileSize)
        {
            switch (fileSize)
            {
                case FileSize.KB:
                    return file.Length <= size * 1024;
                case FileSize.MB:
                    return file.Length <= size * 1024 * 1024;
                case FileSize.GB:
                    return file.Length <= size * 1024 * 1024 * 1024;
                default:
                    return false;
            }
        }
    }
}
