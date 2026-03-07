
using AutoMapper;
using JobSearch.Application.DTOs.BlogPage.Category;
using JobSearch.Application.Interfaces.Repositories.BlogPage;
using JobSearch.Application.Interfaces.Services.BlogPage;
using JobSearch.Domain.Entities.BlogPage;

namespace JobSearch.Persistence.Implementations.Services.BlogPage
{
    internal class CategoryService:ICategoryService
    {
        private readonly ICategoryRepository _repository;
        private readonly IMapper _mapper;

        public CategoryService(ICategoryRepository repository,IMapper mapper)
        {
            _repository = repository;
            _mapper = mapper;
        }
        public async Task<IReadOnlyList<GetCategoryItemDto>> GetAllAsync()
        {
            IReadOnlyList<Category> categories = await _repository.GetAllAsync(includes:nameof(Category.Blogs));
            return _mapper.Map<IReadOnlyList<GetCategoryItemDto>>(categories);
        }


        public async Task<GetCategoryDto> GetByIdAsync(long Id)
        {
            Category category=await _repository.GetByIdAsync(Id);
            if (category == null)
                throw new Exception("This entity not found");
            return _mapper.Map<GetCategoryDto>(category);
        }


        public async Task CreateAsync(PostCategoryDto postCategory)
        {
            if (await _repository.AnyAsync(c => c.Name == postCategory.Name))
                throw new Exception("This name already exists");

            _repository.Create(_mapper.Map<Category>(postCategory));
            await _repository.SaveChangesAsync();
        }



        public async Task UpdateAsync(long Id,PutCategoryDto putCategory)
        {
            Category category= await _repository.GetByIdAsync(Id);
            if (category == null)
                throw new Exception("This entity not found");

            if (await _repository.AnyAsync(c => c.Name == putCategory.Name && c.Id != Id))
                throw new Exception("This name already exists");

            _repository.Update(_mapper.Map(putCategory, category));
            await _repository.SaveChangesAsync();
        }


        public async Task DeleteAsync(long Id)
        {
            Category category = await _repository.GetByIdAsync(Id);
            if (category == null)
                throw new Exception("This entity not found");

            _repository.Delete(category);
            await _repository.SaveChangesAsync();
        }


    }
}
