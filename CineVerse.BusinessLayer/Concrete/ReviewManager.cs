using CineVerse.BusinessLayer.Abstract;
using CineVerse.DataAccessLayer.Abstract;
using CineVerse.EntityLayer.Entities;
using System.Linq.Expressions;

namespace CineVerse.BusinessLayer.Concrete
{
    public class ReviewManager : IReviewService
    {
        private readonly IReviewDal _reviewDal;

        public ReviewManager(IReviewDal reviewDal)
        {
            _reviewDal = reviewDal;
        }

        public void TDelete(Review entity)
        {
            if (entity != null && entity.ReviewId > 0)
            {
                _reviewDal.Delete(entity);
            }
            else
            {
                // Geçersiz yorum bilgisi.
            }
        }

        public List<Review> TGetAll()
        {
            return _reviewDal.GetAll();
        }

        public Review TGetById(int id)
        {
            return _reviewDal.GetById(id);
        }

        public List<Review> TGetListByFilter(Expression<Func<Review, bool>> filter)
        {
            throw new NotImplementedException();
        }

        public void TInsert(Review entity)
        {
            if (entity == null)
            {
                // Yorum bilgileri boş olamaz.
            }
            else if (string.IsNullOrWhiteSpace(entity.ReviewTitle))
            {
                // Yorum başlığı boş olamaz.
            }
            else if (entity.ReviewTitle.Length < 5 ||
                     entity.ReviewTitle.Length > 100)
            {
                // Geçersiz başlık uzunluğu.
            }
            else if (string.IsNullOrWhiteSpace(entity.ReviewComment))
            {
                // Yorum içeriği boş olamaz.
            }
            else if (entity.ReviewComment.Length < 20 ||
                     entity.ReviewComment.Length > 2000)
            {
                // Geçersiz yorum uzunluğu.
            }
            else if (entity.ReviewRating < 1 ||
                     entity.ReviewRating > 10)
            {
                // Puan 1 ile 10 arasında olmalıdır.
            }
            else if (entity.MovieId <= 0)
            {
                // Geçersiz film bilgisi.
            }
            else if (entity.AppUserId <= 0)
            {
                // Geçersiz kullanıcı bilgisi.
            }
            else
            {
                entity.ReviewDate = DateTime.UtcNow;
                entity.ReviewIsApproved = false;
                entity.ReviewStatus = true;
                entity.ReviewLikeCount = 0;

                _reviewDal.Insert(entity);
            }
        }

        public void TUpdate(Review entity)
        {
            if (entity == null || entity.ReviewId <= 0)
            {
                // Geçersiz yorum bilgisi.
                return;
            }

            var existingReview =
                _reviewDal.GetById(entity.ReviewId);

            if (existingReview == null)
            {
                // Yorum bulunamadı.
            }
            else if (string.IsNullOrWhiteSpace(entity.ReviewTitle) ||
                     entity.ReviewTitle.Length < 5 ||
                     entity.ReviewTitle.Length > 100)
            {
                // Geçersiz yorum başlığı.
            }
            else if (string.IsNullOrWhiteSpace(entity.ReviewComment) ||
                     entity.ReviewComment.Length < 20 ||
                     entity.ReviewComment.Length > 2000)
            {
                // Geçersiz yorum içeriği.
            }
            else if (entity.ReviewRating < 1 ||
                     entity.ReviewRating > 10)
            {
                // Geçersiz puan bilgisi.
            }
            else
            {
                existingReview.ReviewTitle = entity.ReviewTitle;
                existingReview.ReviewComment = entity.ReviewComment;
                existingReview.ReviewRating = entity.ReviewRating;
                existingReview.ReviewContainsSpoiler =
                    entity.ReviewContainsSpoiler;

                existingReview.ReviewIsApproved = false;

                _reviewDal.Update(existingReview);
            }
        }
    }
}

