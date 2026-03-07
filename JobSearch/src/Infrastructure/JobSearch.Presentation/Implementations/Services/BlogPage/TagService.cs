using AutoMapper;
using JobSearch.Application.DTOs.BlogPage.Tag;
using JobSearch.Application.Interfaces.Repositories.BlogPage;
using JobSearch.Application.Interfaces.Services.BlogPage;
using JobSearch.Domain.Entities.BlogPage;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Persistence.Implementations.Services.BlogPage
{
    internal class TagService:ITagService
    {
        private readonly IMapper _mapper;
        private readonly ITagRepository _repository;

        public TagService(ITagRepository repository,IMapper mapper)
        {
            _repository = repository;
            _mapper = mapper;
        }

        public async Task<IReadOnlyList<GetTagItemDto>> GetAllAsync()
        {
            IReadOnlyList<Tag> tags = await _repository.GetAllAsync();
            return _mapper.Map<IReadOnlyList<GetTagItemDto>>(tags);
        }
        public async Task<GetTagDto> GetByIdAsync(long id)
        {
            Tag tag=await _repository.GetByIdAsync(id);
            if (tag is null)
                throw new Exception("This entity does not exists");

            return _mapper.Map<GetTagDto>(tag);
        }
        public async Task CreateAsync(PostTagDto tagDto)
        {
            bool resultName = await _repository.AnyAsync(t => t.Name == tagDto.Name);
            if (resultName)
                throw new Exception("This name alreaady exists");

            _repository.Create(_mapper.Map<Tag>(tagDto));
            await _repository.SaveChangesAsync();
        }
        public async Task UpdateAsync(long id,PutTagDto tagDto)
        {
            Tag tag= await _repository.GetByIdAsync(id);
            if (tag is null)
                throw new Exception("This entity does not exists");

            bool resultName=await _repository.AnyAsync(t=>t.Name==tagDto.Name && t.Id!=id);
            if (resultName)
                throw new Exception("This entity name already exists");
            _repository.Update(_mapper.Map(tagDto,tag));
            await _repository.SaveChangesAsync();
        }
        public async Task DeleteAsync(long id)
        {
            Tag tag=await _repository.GetByIdAsync(id);
            if (tag is null)
                throw new Exception("This entity not found");

            _repository.Delete(tag);
            await _repository.SaveChangesAsync();
        }
    }
}
